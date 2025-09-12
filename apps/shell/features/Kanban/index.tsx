import { useEffect, useRef, useState } from "react";
import List from "../../components/List";
import type { Item } from "../../models/Item";
import styles from "./styles.module.scss";
import Automerge from "automerge";
import { items, ListData } from "../../utils/test-data";
import { NotesModal } from "@/components/NotesModal";
import { AITaskModal } from "@/components/AITaskModal";
import { Button } from "@/components/ui/button";
import { Sparkles, StickyNote } from "lucide-react";

const roomId = "real-time-room";

const Kanban = () => {
  const [itemsState, setItemsState] = useState<Record<string, Item[]>>({
    todo: items.filter((item) => item.status === "todo"),
    "in-progress": items.filter((item) => item.status === "in-progress"),
    done: items.filter((item) => item.status === "done"),
  });
  const [notesOpen, setNotesOpen] = useState(false);
  const [aiTaskOpen, setAiTaskOpen] = useState(false);

  const handleDragStart = (e: React.DragEvent, item: Item) => {
    const stringifiedItem = JSON.stringify(item);
    e.dataTransfer.setData("text/plain", stringifiedItem);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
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
      wsRef.current?.send(
        JSON.stringify({
          type: "task_update",
          room: roomId,
          items: JSON.stringify(newState),
        })
      );
      return newState;
    });
  };

  const handleDragOver = (e: any) => {
    e.preventDefault();
  };
  const [text, setText] = useState("");
  const wsRef = useRef<any>(null);
  const docRef = useRef<any>(Automerge.init());

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:4000");
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("WebSocket connected");
      ws.send(JSON.stringify({ type: "join", room: roomId }));
    };

    ws.onmessage = (ev) => {
      console.log("Message received from server");
      const msg = JSON.parse(ev.data);
      if (msg.type === "sync") {
        const serverDoc = Automerge.load(msg.binary);
        docRef.current = Automerge.merge(docRef.current, serverDoc);
        const txt = docRef.current.text.toString();
        setText(txt);
      }
      if (msg.type === "task_update_sync") {
        setItemsState(JSON.parse(msg.items));
      }
    };

    return () => ws.close();
  }, [roomId]);

  function localChange(newValue: string) {
    const newDoc = Automerge.change(docRef.current, (doc: any) => {
      if (!doc.text) doc.text = new Automerge.Text();
      doc.text = newValue;
    });
    docRef.current = newDoc;
    setText(newValue);

    const binary = Automerge.save(newDoc);

    wsRef.current.send(
      JSON.stringify({
        type: "changes",
        room: roomId,
        change: btoa(binary),
      })
    );
  }

  const addTask = (title: string, description: string) => {
    const newTask: Item = {
      id: Date.now().toString(),
      title,
      description,
      status: "todo",
      assignedTo: "Unassigned",
      type: "Task",
    };
    setItemsState({ ...itemsState, todo: [...itemsState["todo"], newTask] });
  };
  return (
    <div className="min-h-screen bg-gradient-background p-6">
      <div className="mx-auto max-w-7xl">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Project Board
          </h1>
          <p className="text-muted-foreground mt-2">
            Organize and track your tasks efficiently
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            size="lg"
            onClick={() => setNotesOpen(true)}
            className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/80 transition-smooth"
          >
            <StickyNote className="mr-2 h-5 w-5" />
            Notes
          </Button>
          <Button
            size="lg"
            onClick={() => setAiTaskOpen(true)}
            className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-card"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Generate Tasks with AI
          </Button>
        </div>
        <div className={styles["lists_container"]}>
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
        </div>
      </div>
      <NotesModal open={notesOpen} onOpenChange={setNotesOpen} />
      <AITaskModal
        open={aiTaskOpen}
        onOpenChange={setAiTaskOpen}
        onAddTask={addTask}
      />
      {/* <CollaborativeEditor localChange={localChange} text={text} /> */}
    </div>
  );
};

export default Kanban;
