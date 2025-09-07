import { useState } from "react";
import List from "../../components/List";
import type { Item } from "../../models/Item";
import CollaborativeEditorCRDT from "../CollaborativeEditor";
import styles from "./styles.module.scss";

const items: Item[] = [
  {
    id: 1,
    title: "Item 1",
    description: "This is item 1",
    status: "todo",
    assignedTo: "Alice",
    type: "task",
  },
  {
    id: 2,
    title: "Item 2",
    description: "This is item 2",
    status: "in-progress",
    assignedTo: "John",
    type: "feature",
  },
  {
    id: 3,
    title: "Item 3",
    description: "This is item 3",
    status: "done",
    assignedTo: "Bob",
    type: "bug",
  },
  {
    id: 4,
    title: "Design Login Page",
    description: "Create a responsive login page UI",
    status: "todo",
    assignedTo: "Emma",
    type: "task",
  },
  {
    id: 5,
    title: "Fix Navbar Bug",
    description: "Navbar does not collapse on mobile",
    status: "in-progress",
    assignedTo: "Liam",
    type: "bug",
  },
  {
    id: 6,
    title: "Implement Dark Mode",
    description: "Add dark mode toggle to settings",
    status: "done",
    assignedTo: "Olivia",
    type: "feature",
  },
  {
    id: 7,
    title: "Update Readme",
    description: "Add setup instructions to README file",
    status: "todo",
    assignedTo: "Noah",
    type: "task",
  },
  {
    id: 8,
    title: "Optimize Images",
    description: "Compress images for faster load times",
    status: "in-progress",
    assignedTo: "Sophia",
    type: "task",
  },
];

const ListData = [
  { displayName: "To Do", id: "todo" },
  { displayName: "In Progress", id: "in-progress" },
  { displayName: "Done", id: "done" },
];
const Kanban = () => {
  const [itemsState, setItemsState] = useState<Record<string, Item[]>>({
    todo: items.filter((item) => item.status === "todo"),
    "in-progress": items.filter((item) => item.status === "in-progress"),
    done: items.filter((item) => item.status === "done"),
  });

  const handleDragStart = (e: React.DragEvent, item: Item) => {
    const stringifiedItem = JSON.stringify(item);
    e.dataTransfer.setData("text/plain", stringifiedItem);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    console.log("Drop event", e);
    const status = (e.currentTarget as HTMLElement).getAttribute("data-status");
    if (!status) return;
    const item = e.dataTransfer.getData("text/plain");
    const movedItem = JSON.parse(item) as Item;
    setItemsState((prev) => {
      const newState = { ...prev };
      newState[movedItem.status] = newState[movedItem.status].filter(
        (i) => i.id !== movedItem.id
      );
      newState[status] = [
        { ...movedItem, status: status as Item["status"] },
        ...newState[status],
      ];
      return newState;
    });
  };

  const handleDragOver = (e: any) => {
    e.preventDefault(); // Necessary to allow drop
  };

  return (
    <div className={styles["kanban_container"]}>
      {ListData.map((list) => (
        <List
          id={list.id}
          listName={list.displayName}
          items={itemsState[list.id]}
          handleDragStart={handleDragStart}
          handleDragOver={handleDragOver}
          handleDrop={handleDrop}
          key={list.id}
        />
      ))}
      <CollaborativeEditorCRDT roomId="kanban-collab" />
    </div>
  );
};

export default Kanban;
