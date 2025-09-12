import type { Item } from "../models/Item";

export const items: Item[] = [
  {
    id: 1,
    title: "Update Routes",
    description: "Routes should be updated to use new API",
    status: "todo",
    assignedTo: "Alice",
    type: "Task",
  },
  {
    id: 2,
    title: "Implement real time diting",
    description: "All users should get updated data in real time",
    status: "in-progress",
    assignedTo: "John",
    type: "Feature",
  },
  {
    id: 3,
    title: "Fix Login Bug",
    description: "Login fails on incorrect password",
    status: "done",
    assignedTo: "Bob",
    type: "Bug",
  },
  {
    id: 4,
    title: "Design Login Page",
    description: "Create a responsive login page UI",
    status: "todo",
    assignedTo: "Emma",
    type: "Task",
  },
  {
    id: 5,
    title: "Fix Navbar Bug",
    description: "Navbar does not collapse on mobile",
    status: "in-progress",
    assignedTo: "Liam",
    type: "Bug",
  },
  {
    id: 6,
    title: "Implement Dark Mode",
    description: "Add dark mode toggle to settings",
    status: "done",
    assignedTo: "Olivia",
    type: "Feature",
  },
  {
    id: 7,
    title: "Update Readme",
    description: "Add setup instructions to README file",
    status: "todo",
    assignedTo: "Noah",
    type: "Task",
  },
  {
    id: 8,
    title: "Optimize Images",
    description: "Compress images for faster load times",
    status: "in-progress",
    assignedTo: "Sophia",
    type: "Task",
  },
];

export const ListData = [
  { displayName: "To Do", id: "todo" },
  { displayName: "In Progress", id: "in-progress" },
  { displayName: "Done", id: "done" },
];