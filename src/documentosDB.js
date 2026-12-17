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

export { obterDocumentos, encontrarDocumento, atualizaDocumento };