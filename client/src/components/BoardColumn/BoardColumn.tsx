import { BoardCard } from "../BoardCard/BoardCard";
import styles from "./BoardColumn.module.css";
import type { Card } from "../../types/card";

type Props = {
  cards: Card[];
  onToggle: (id: string, isDone: boolean) => void;
};

export function BoardColumn({ cards, onToggle }: Props) {
  return (
    <section className={styles.column}>
      <h2 className={styles.title}>К выполнению</h2>
      <div className={styles.cards}>
        {cards.map((card) => (
          <BoardCard 
            key={card.id} 
            title={card.title} 
            isDone={card.isDone} 
            onToggle={() => onToggle(card.id, !card.isDone)}
          />
        ))}
      </div>
    </section>
  );
}