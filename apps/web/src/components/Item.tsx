import type { Item } from "../models/Item";
import styles from "./styles.module.scss";
interface ItemProps {
  id: number;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "done";
  assignedTo: string;
  type: "task" | "bug" | "feature";
  handleDragStart?: (e: React.DragEvent, itemId: Item) => void;
}
const DisplayItem: React.FC<ItemProps> = ({
  id,
  title,
  description,
  status,
  assignedTo,
  type,
  handleDragStart,
}) => {
  const item: Item = { id, title, description, status, assignedTo, type };
  return (
    <div
      draggable={!!handleDragStart}
      className={styles["item_container"]}
      onDragStart={
        handleDragStart ? (e) => handleDragStart(e, item) : undefined
      }
    >
      <div className={styles["item_row_1"]}>
        <h4>{title}</h4>
        <p>{status}</p>
      </div>
      <div className={styles["item_row_2"]}>
        <p>{description}</p>
        <p>{assignedTo}</p>
      </div>
      <p>{type}</p>
    </div>
  );
};

export default DisplayItem;
