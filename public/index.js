import { obterDocumentos } from "./socket-front-index.js";

const listaDocumentos = document.getElementById("document-list");

function inserirLinkDocumento(nome) {
  const link = document.createElement("a");

  link.href = `document.html?name=${encodeURIComponent(nome)}`;
  link.className = "list-group-item list-group-item-action";
  link.textContent = nome;

  listaDocumentos.appendChild(link);
}

obterDocumentos((documentos) => {
  listaDocumentos.replaceChildren();

  documentos.forEach((documento) => {
    inserirLinkDocumento(documento.nome);
  });
});
