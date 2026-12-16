import { emitirTextoEditor } from "./socket-front-document.js";

const textoEditor = document.getElementById("text-editor");

textoEditor.addEventListener("keyup", () => {
  emitirTextoEditor(textoEditor.value);
});

function atualizaTextoEditor(texto) {
  textoEditor.value = texto;
}

export { atualizaTextoEditor };