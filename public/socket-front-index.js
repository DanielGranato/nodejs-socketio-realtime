const socket = io();

function obterDocumentos(exibirDocumentos) {
  socket.emit("obter_documentos", exibirDocumentos);
}

export { obterDocumentos };
