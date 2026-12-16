import styles from "./BoardHeader.module.css";

type Props = {
  hideDone: boolean;
  onHideDoneChange: (value: boolean) => void;
};

export function BoardHeader({ hideDone, onHideDoneChange }: Props) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Канбан-доска</h1>
      <div className={styles.controls}>
        <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={hideDone}
            onChange={(e) => onHideDoneChange(e.target.checked)}
          />
          Скрыть выполненные
        </label>
      </div>
    </header>
  );
}