// CollaborativeEditorCRDT.jsx
import { useEffect, useRef, useState } from "react";
import Automerge from "automerge";

export default function CollaborativeEditorCRDT({
  roomId,
}: {
  roomId: string;
}) {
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
    };

    return () => ws.close();
  }, [roomId]);

  function localChange(newValue: string) {
    // produce local change
    const newDoc = Automerge.change(docRef.current, (doc: any) => {
      if (!doc.text) doc.text = new Automerge.Text();
      doc.text = newValue;
    });
    docRef.current = newDoc;
    setText(newValue);

    // send the doc as base64 (simple approach)
    const binary = Automerge.save(newDoc);
    // send as JSON with binary string
    wsRef.current.send(
      JSON.stringify({
        type: "changes",
        room: roomId,
        change: btoa(binary),
      })
    );
  }

  return (
    <div style={{ padding: 12 }}>
      <h3>Notes</h3>
      <textarea
        value={text}
        onChange={(e) => localChange(e.target.value)}
        rows={15}
        style={{ width: "25vw", height: "80vh", fontSize: 16 }}
      />
    </div>
  );
}
