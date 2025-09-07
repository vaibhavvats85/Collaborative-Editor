export interface Item {
  id: number;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "done";
  assignedTo: string;
  type: "task" | "bug" | "feature";
}
