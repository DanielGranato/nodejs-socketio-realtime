import {
    emitirTextoEditor,
    selecionarDocumento,
    emitirExcluirDocumento,
  } from "./socket-front-document.js";
  
  const parametros = new URLSearchParams(window.location.search);
  const nomeDocumento = parametros.get("name");
  
  const textoEditor = document.getElementById("text-editor");
  const tituloDocumento = document.getElementById("document-title");
  
  tituloDocumento.textContent = nomeDocumento || "Untitled document";
  
  selecionarDocumento(nomeDocumento);
  
  textoEditor.addEventListener("keyup", () => {
    emitirTextoEditor({
      texto: textoEditor.value,
      nomeDocumento,
    });
  });
  
  function atualizaTextoEditor(texto) {
    textoEditor.value = texto;
  }
  
  const botaoExcluir = document.getElementById("delete-document");

  botaoExcluir.addEventListener("click", () => {
    if (confirm(`Delete the document "${nomeDocumento}"?`)) {
      emitirExcluirDocumento(nomeDocumento);
    }
  });

  function alertarERedirecionar(nome) {
    if (nome === nomeDocumento) {
      alert(`Document "${nome}" was deleted.`);
      window.location.href = "index.html";
    }
  }

  export { atualizaTextoEditor, alertarERedirecionar };