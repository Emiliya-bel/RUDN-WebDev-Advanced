import { useState } from "react";
import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import styles from "./App.module.css";
import type { Card } from "./types/card";
import { updateCardDone } from "./api/cards";

const initialCards: Card[] = [
  { id: '1', title: 'Первая карточка', isDone: true },
  { id: '2', title: 'Вторая карточка', isDone: false },
  { id: '3', title: 'Третья карточка', isDone: false },
  { id: '4', title: 'Четвертая карточка', isDone: false },
];

function App() {
  const [cards, setCards] = useState<Card[]>(initialCards);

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
      <BoardHeader />
      <main className={styles.board}>
        <NewCardForm />
        <div className={styles.columns}>
          {}
          <BoardColumn cards={cards} onToggle={handleToggle} />
        </div>
      </main>
    </div>
  );
}

export default App;