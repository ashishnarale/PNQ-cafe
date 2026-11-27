import styles from "./DemoNotice.module.css";

export function DemoNotice() {
  return (
    <p className={styles.banner} role="status">
      Demo UI — changes are not saved to a database
    </p>
  );
}