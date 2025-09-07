// server_crdt.js
const express = require("express");
const http = require("http");
const WebSocket = require("ws");
const Automerge = require("automerge");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

/*
  Simple room-based doc sync:
  - Maintain one Automerge doc per room in memory (persist to disk/DB in prod).
  - Broadcast changes (Automerge binary) to others.
*/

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
      }
    } catch (err) {
      console.error("msg err", err);
    }
  });
});

server.listen(4000, () => console.log("CRDT server listening on :4000"));
