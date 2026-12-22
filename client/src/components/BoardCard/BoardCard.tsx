import styles from "./BoardCard.module.css";

type BoardCardProps = {
  title: string;
  isDone?: boolean;
  onToggle?: () => void;
};

export function BoardCard({ title, isDone, onToggle }: BoardCardProps) {
  return (
    <div className={isDone ? styles.isDone : styles.card}>
      <label
        style={{
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <input
          type="checkbox"
          checked={isDone || false}
          onChange={onToggle}
        />
        <span>{title}</span>
      </label>
    </div>
  );
}