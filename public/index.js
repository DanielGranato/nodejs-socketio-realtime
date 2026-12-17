import { obterDocumentos, emitirAdicionarDocumento } from "./socket-front-index.js";

const listaDocumentos = document.getElementById("document-list");
const form = document.getElementById("add-document-form");
const inputDocumento = document.getElementById("document-input");

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nome = inputDocumento.value.trim();

  if (!nome) return;

  emitirAdicionarDocumento(nome, (adicionado) => {
    if (adicionado) {
      form.reset();
    } else {
      alert(`The document "${nome}" already exists.`);
    }
  });
});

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

function removerLinkDocumento(nome) {
  const link = [...listaDocumentos.children].find((item) => {
    return item.textContent === nome;
  });

  link?.remove();
}

export { inserirLinkDocumento, removerLinkDocumento };
