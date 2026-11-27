import styles from "./BarChart.module.css";

export interface BarChartItem {
  label: string;
  value: number;
}

interface BarChartProps {
  items: BarChartItem[];
  valueSuffix?: string;
}

export function BarChart({ items, valueSuffix = "" }: BarChartProps) {
  const max = Math.max(...items.map((i) => i.value), 1);

  return (
    <div className={styles.chart} role="img" aria-label="Bar chart">
      {items.map((item) => (
        <div key={item.label} className={styles.row}>
          <span className={styles.label}>{item.label}</span>
          <div className={styles.track}>
            <div className={styles.bar} style={{ width: `${(item.value / max) * 100}%` }} />
          </div>
          <span className={styles.value}>
            {item.value}
            {valueSuffix}
          </span>
        </div>
      ))}
    </div>
  );
}