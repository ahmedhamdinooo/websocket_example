# Example WebSocket (Socket.IO) — Project README

This repository contains a small NestJS example demonstrating a Socket.IO-based WebSocket gateway. The gateway shows two behaviors: broadcasting messages to all connected clients and sending a direct message to a single client.

Important files

- [src/chat.gateway.ts](src/chat.gateway.ts) — the WebSocket gateway implementation

Overview

- The gateway uses the NestJS WebSockets module with the Socket.IO adapter.
- On connection it logs the connected socket id.
- Handlers implemented:
  - `newSentMessage`: broadcast a string message to all clients.
  - `sendSingleMessage`: send a message to a specific socket id. Payload: `{ targetClientId, message }`. The server emits `{ from, message }` to the target.

Run locally

Install dependencies and start in development mode:

```bash
npm install
npm run start:dev
```

By default the Socket.IO server is available on the same host and port as the NestJS HTTP server (for example `http://localhost:3000`).

Browser example

Add this snippet to an HTML page to connect and test the gateway:

```html
<script src="https://cdn.socket.io/4.7.1/socket.io.min.js"></script>
<script>
  const socket = io();
  socket.on('connect', () => console.log('connected', socket.id));
  socket.on('newSentMessage', (m) => console.log('broadcast', m));
  socket.on('sendSingleMessage', (p) => console.log('private', p));

  // broadcast
  socket.emit('newSentMessage', 'Hello everyone');

  // direct message (replace target id)
  socket.emit('sendSingleMessage', {
    targetClientId: 'TARGET_ID',
    message: 'Hi',
  });
</script>
```

Node client example

```js
const { io } = require('socket.io-client');
const socket = io('http://localhost:3000');
socket.on('connect', () => {
  console.log('connected', socket.id);
  socket.emit('newSentMessage', 'Hello from node');
});
socket.on('newSentMessage', console.log);
socket.on('sendSingleMessage', console.log);
```

Troubleshooting

- If clients cannot connect, check CORS settings and any reverse-proxy configuration.
- Ensure client and server Socket.IO versions are compatible (v4 client with v4 server is recommended).
- Use server logs (`client connected: <id>`) to obtain socket ids for direct messaging.


For more details and examples see  [src/chat.gateway.ts](src/chat.gateway.ts).
