import { useState, useEffect } from "react";
import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import styles from "./App.module.css";
import type { Card } from "./types/card";
import { fetchCards, updateCardDone } from "./api/cards";

function App() {
  const [cards, setCards] = useState<Card[]>([]);
  const [hideDone, setHideDone] = useState(false);

  useEffect(() => {
    fetchCards(hideDone)
      .then((data) => setCards(data))
      .catch((error) => console.error("Ошибка загрузки карточек:", error));
  }, [hideDone]);

  const handleToggle = async (id: string, isDone: boolean) => {
    try {
      await updateCardDone(id, isDone);
      setCards((prevCards) =>
        prevCards.map((card) =>
          card.id === id ? { ...card, isDone } : card
        )
      );
    } catch (error) {
      console.error("Ошибка при обновлении:", error);
    }
  };

  return (
    <div className={styles.app}>
      <BoardHeader hideDone={hideDone} onHideDoneChange={setHideDone} />
      <main className={styles.board}>
        <NewCardForm />
        <div className={styles.columns}>
          <BoardColumn cards={cards} onToggle={handleToggle} />
        </div>
      </main>
    </div>
  );
}

export default App;