import { documentosColecao } from "./dbconnect.js";

function obterDocumentos() {
  return documentosColecao.find().toArray();
}

function encontrarDocumento(nome) {
  const documento = documentosColecao.findOne({
    nome,
  });

  return documento;
}

function adicionarDocumento(nome) {
  return documentosColecao.insertOne({
    nome,
    texto: "",
  });
}

function atualizaDocumento(nome, texto) {
  const atualizacao = documentosColecao.updateOne(
    {
      nome,
    },
    {
      $set: {
        texto,
      },
    }
  );

  return atualizacao;
}

function excluirDocumento(nome) {
  return documentosColecao.deleteOne({
    nome,
  });
}

export { excluirDocumento, obterDocumentos, adicionarDocumento, encontrarDocumento, atualizaDocumento };