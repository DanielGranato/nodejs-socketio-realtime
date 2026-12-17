import { MongoClient } from "mongodb";

const cliente = new MongoClient(process.env.MONGO_URI);

let documentosColecao;

try {
  await cliente.connect();

  const db = cliente.db();
  await db.command({ ping: 1 });
  documentosColecao = db.collection("docs");

  console.log(`Conectado ao banco ${db.databaseName}!`);
} catch (erro) {
  console.log("Erro ao conectar ao banco:", erro.message);
}

export { cliente, documentosColecao };
