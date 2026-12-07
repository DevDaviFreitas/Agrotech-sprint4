//acessibilidade inicial
let ajusteFonte = Number(localStorage.getItem("ajusteFonte")) || 0;

const fontesOriginais = new WeakMap();

function aplicarFonte() {
    document.querySelectorAll("h1, h2, h3, h4, p, span, a, button, label, strong, small").forEach(elemento => {
        if (!fontesOriginais.has(elemento)) {
            fontesOriginais.set(elemento, parseFloat(getComputedStyle(elemento).fontSize));
        }

        elemento.style.fontSize = Math.max(10, fontesOriginais.get(elemento) + ajusteFonte) + "px";
    });
}

function aumentarFonte() {
    ajusteFonte += 2;
    localStorage.setItem("ajusteFonte", ajusteFonte);
    aplicarFonte();
}

function diminuirFonte() {
    ajusteFonte = Math.max(-6, ajusteFonte - 2);
    localStorage.setItem("ajusteFonte", ajusteFonte);
    aplicarFonte();
}

function alterarContraste() {
    document.body.classList.toggle("contraste");

    localStorage.setItem("contraste",
        document.body.classList.contains("contraste"));
}

document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("contraste") === "true") {
        document.body.classList.add("contraste");
    }

    aplicarFonte();
});