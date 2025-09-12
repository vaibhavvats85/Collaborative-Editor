export interface Item {
  id: number | string;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "done";
  assignedTo: string;
  type: "Task" | "Bug" | "Feature";
}
