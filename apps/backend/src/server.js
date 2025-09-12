// server_crdt.js
import express from "express";
import http, { get } from "http";
import { WebSocketServer } from "ws";
import Automerge from "automerge";
import { AgentExecuter } from "./agents/executor.js";
import cors from "cors";
import dotenv from "dotenv";
import { getCreateTaskPrompt } from "./prompts/CreateTasks.js";

dotenv.config();
// Enable CORS for all routes
const app = express();
app.use(cors());

const server = http.createServer(app);
const wss = new WebSocketServer({ server });

/*
  Simple room-based doc sync:
  - Maintain one Automerge doc per room in memory (persist to disk/DB in prod).
  - Broadcast changes (Automerge binary) to others.
*/

app.get("/health", (req, res) => {
  res.send("OK");
});

app.post("/call/agent", express.json(), async (req, res) => {
  try {
    const { input } = req.body;
    if (!input) {
      return res.status(400).json({ error: "Missing agent or input" });
    }
    try {
      const agentExecuter = new AgentExecuter();
      await agentExecuter.init();
      const output = await agentExecuter.run(input);
      res.json({ output });
    } catch (err) {
      console.error("Agent execution error:", err);
      res.status(500).json({ error: "Agent execution failed" });
    }
  } catch (error) {
    console.error("Call agent error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/create/tasks", express.json(), async (req, res) => {
  try {
    const { feature, maxTasks, model } = req.body;
    if (!feature || !model) {
      return res.status(400).json({ error: "Missing agent or input" });
    }
    try {
      const prompt = getCreateTaskPrompt(feature, maxTasks || 6);
      const agentExecuter = new AgentExecuter();
      await agentExecuter.init();
      const output = await agentExecuter.invokeModel(prompt, model);
      res.json({ output });
    } catch (err) {
      console.error("Model execution error:", err);
      res.status(500).json({ error: "Model execution failed" });
    }
  } catch (error) {
    console.error("Call Model error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

const docs = {}; // roomId -> { doc, history? }

function createDocIfMissing(roomId) {
  if (!docs[roomId]) {
    let doc = Automerge.init();
    doc = Automerge.change(doc, (d) => {
      d.text = new Automerge.Text();
    });
    docs[roomId] = { doc };
  }
}

wss.on("connection", (ws) => {
  let roomId = null;

  ws.on("message", (msg) => {
    try {
      const parsed = JSON.parse(msg);
      if (parsed.type === "join") {
        roomId = parsed.room;
        createDocIfMissing(roomId);
        // send full doc binary (base64)
        const binary = Automerge.save(docs[roomId].doc);
        ws.send(JSON.stringify({ type: "sync", binary }));
      } else if (parsed.type === "changes") {
        // binary as base64 string of diff to apply
        const changeB64 = parsed.change;
        createDocIfMissing(parsed.room);
        const docObj = docs[parsed.room];

        // apply change onto server doc
        const serverDoc = Automerge.load(Automerge.save(docObj.doc));
        // merge incoming change
        const incomingDoc = Automerge.load(Buffer.from(changeB64, "base64"));
        docObj.doc = Automerge.merge(serverDoc, incomingDoc);
        // broadcast new binary to others
        const outBinary = Automerge.save(docObj.doc);
        wss.clients.forEach((client) => {
          if (client !== ws && client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify({ type: "sync", binary: outBinary }));
          }
        });
      } else if (parsed.type === "task_update") {
        // Broadcast task updates to all clients in the same room
        wss.clients.forEach((client) => {
          if (client !== ws && client.readyState === WebSocket.OPEN) {
            client.send(
              JSON.stringify({ type: "task_update_sync", items: parsed.items })
            );
          }
        });
      }
    } catch (err) {
      console.error("msg err", err);
    }
  });
});

server.listen(4000, "0.0.0.0", () =>
  console.log("CRDT server listening on :4000")
);
