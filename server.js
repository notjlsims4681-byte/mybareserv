import express from "express";
import { createServer } from "node:http";
import { createBareServer } from "@tomphttp/bare-server-node";
import cors from "cors";

// This creates the bare server path
const bare = createBareServer("/bare/");
const app = express();

app.use(cors());

// A simple test page so we know it's awake
app.get("/", (req, res) => {
  res.send("Blackhole Backend is Online and Ready!");
});

const server = createServer();

server.on("request", (req, res) => {
  if (bare.shouldRoute(req)) {
    bare.routeRequest(req, res);
  } else {
    app(req, res);
  }
});

server.on("upgrade", (req, socket, head) => {
  if (bare.shouldRoute(req)) {
    bare.routeUpgrade(req, socket, head);
  } else {
    socket.end();
  }
});

const port = process.env.PORT || 8080;

server.listen({ port }, () => {
  console.log(`Bare Server running on port ${port}`);
});
