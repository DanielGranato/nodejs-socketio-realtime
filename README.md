# DGM Docs

A real-time collaborative text editor built with Node.js, Socket.IO and MongoDB. People who open the same document see each other's changes as they type.

## Features

- List, create and delete documents
- Edit a document together in real time
- Every change is saved to MongoDB
- The document list updates in all open tabs

## Tech stack

- **Server:** Node.js, Express 5, Socket.IO 4
- **Database:** MongoDB Atlas (official `mongodb` driver)
- **Front end:** HTML, vanilla JavaScript modules and Bootstrap 5

## Getting started

### Requirements

- Node.js 20.6 or later (the `dev` script uses `--env-file`)
- A MongoDB database, such as a free cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

### Installation

```bash
git clone https://github.com/DanielGranato/nodejs-socketio-realtime.git
cd nodejs-socketio-realtime
npm install
```

### Configuration

Create a `.env` file in the project root:

```
MONGO_URI=mongodb+srv://USER:PASSWORD@YOUR-CLUSTER.mongodb.net/YOUR-DATABASE
```

Documents are stored in the `docs` collection of that database, in this format:

```json
{ "nome": "JavaScript", "texto": "Document content" }
```

On Atlas, remember to add your IP address under **Network Access**. The `.env` file is ignored by Git.

### Running

```bash
npm run dev
```

Open `http://localhost:3000`. To see the real-time sync, open the same document in two tabs.

The pages must be served by this Node server. A static server, such as VS Code's Live Server, cannot run Socket.IO.

## Project structure

```
├── public/
│   ├── index.html                 # Document list
│   ├── index.js
│   ├── socket-front-index.js      # Socket events for the list
│   ├── document.html              # Editor
│   ├── document.js
│   └── socket-front-document.js   # Socket events for the editor
└── src/
    ├── socket-back.js             # Entry point and socket event handlers
    ├── server.js                  # Express, HTTP and Socket.IO setup
    ├── documentosDB.js            # Database queries
    └── dbconnect.js               # MongoDB connection
```

## Socket events

| Event | Direction | Purpose |
|---|---|---|
| `obter_documentos` | client → server | Get the document list |
| `adicionar_documento` | client → server | Create a document (duplicate names are refused) |
| `adicionar_documento_interface` | server → all clients | Announce a new document |
| `selecionar_documento` | client → server | Join a document's room and get its text |
| `texto_editor` | client → server | Save the edited text |
| `texto_editor_clientes` | server → others in the room | Send the new text |
| `excluir_documento` | client → server | Delete a document |
| `excluir_documento_sucesso` | server → all clients | Announce a deletion |

## Known limitations

- There is no authentication: anyone who can reach the server can edit or delete documents.
- Each keystroke sends the whole text, so when two people type at the same moment, the last change wins.
