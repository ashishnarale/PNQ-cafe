import { ShieldOff } from "lucide-react";
import styles from "./AccessDenied.module.css";
import { DemoNotice } from "./DemoNotice";

export function AccessDenied() {
  return (
    <div className={styles.wrap}>
      <DemoNotice />
      <div className={`card-surface ${styles.card}`}>
        <ShieldOff size={40} strokeWidth={1.5} aria-hidden />
        <h2>Access restricted</h2>
        <p>This section is available to the owner role only. Switch to Owner in the sidebar to preview owner-only features.</p>
      </div>
    </div>
  );
}