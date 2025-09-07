import type { Item } from "../models/Item";
import DisplayItem from "./Item";
import styles from "./styles.module.scss";

interface ListProps {
  id: string;
  listName: string;
  items: Item[];
  handleDragStart?: (e: React.DragEvent, itemId: Item) => void;
  handleDrop?: (e: React.DragEvent) => void;
  handleDragOver?: (e: React.DragEvent) => void;
}
const List: React.FC<ListProps> = ({
  id,
  listName,
  items,
  handleDragStart,
  handleDragOver,
  handleDrop,
}) => {
  return (
    <div
      className={styles["list_container"]}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      data-status={id}
    >
      <h1>{listName}</h1>
      <div>
        {items.map((item: Item) => (
          <DisplayItem
            key={item.id}
            {...item}
            handleDragStart={handleDragStart}
          />
        ))}
      </div>
    </div>
  );
};

export default List;
