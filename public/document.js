import {
    emitirTextoEditor,
    selecionarDocumento,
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
  
  export { atualizaTextoEditor };