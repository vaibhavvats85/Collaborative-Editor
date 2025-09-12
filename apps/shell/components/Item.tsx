import type { Item } from "../models/Item";
interface ItemProps {
  id: number | string;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "done";
  assignedTo: string;
  type: "Task" | "Bug" | "Feature";
  handleDragStart?: (e: React.DragEvent, itemId: Item) => void;
}
const statusTitles: Record<string, string> = {
  todo: "To Do",
  "in-progress": "In Progress",
  done: "Done",
};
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
      className="bg-white p-4 rounded mb-4 cursor-move hover:shadow-lg"
      onDragStart={
        handleDragStart ? (e) => handleDragStart(e, item) : undefined
      }
    >
      <div className="flex justify-between items-center mb-2 border-bottom-solid border-b-1 pb-2">
        <h4>{title}</h4>
        <p>{assignedTo}</p>
      </div>
      <div>
        <p>{description}</p>
      </div>
      <div className="flex justify-between items-center mt-4">
        <span className="">{type}</span>
        <p className="border-solid border-1 rounded p-2 pt-0 pb-0">
          {statusTitles[status]}
        </p>
      </div>
    </div>
  );
};

export default DisplayItem;
