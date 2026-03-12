const WebSocket = require("ws");
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log("Relay running on port " + PORT);
});

const wss = new WebSocket.Server({ server });

let clients = [];

wss.on("connection", (ws) => {

  clients.push(ws);

  ws.on("message", (msg) => {
    clients.forEach(c => {
      if (c.readyState === WebSocket.OPEN) {
        c.send(msg.toString());
      }
    });
  });

  ws.on("close", () => {
    clients = clients.filter(c => c !== ws);
  });

});