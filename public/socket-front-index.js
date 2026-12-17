import { inserirLinkDocumento } from "./index.js";

const socket = io();

function obterDocumentos(exibirDocumentos) {
  socket.emit("obter_documentos", exibirDocumentos);
}

function emitirAdicionarDocumento(nome, tratarResposta) {
  socket.emit("adicionar_documento", nome, tratarResposta);
}

socket.on("adicionar_documento_interface", (nome) => {
  inserirLinkDocumento(nome);
});

export { obterDocumentos, emitirAdicionarDocumento };
