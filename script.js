// ABRIR E FECHAR MENU DE TEMAS
const botaomenu = document.getElementById("botaomenu");
const menu = document.querySelector(".menutemas");

botaomenu.addEventListener("click", ()=> {
    menu.classList.toggle("aberto");
});

// MUDAR TEMA
const container = document.querySelector(".container");
const botaoAmarelo = document.querySelector(".btamarelo");
const botaoRosa = document.querySelector(".btrosa");
const botaoAzul = document.querySelector(".btazul");

function mudarTema(tema) {
    container.classList.remove("amarelo", "rosa", "azul");
    container.classList.add(tema);
}

botaoAmarelo.addEventListener("click", () =>{
    mudarTema("amarelo");
});

botaoRosa.addEventListener("click", () =>{
    mudarTema("rosa");
});

botaoAzul.addEventListener("click", () =>{
    mudarTema("azul");
});

// FUNCIONALIDADES DO TEXTO

const botaoNegrito = document.getElementById("negrito");
const botaoItalico = document.getElementById("italico");
const botaoUnderline = document.getElementById("underline");
const botaoRiscado = document.getElementById("riscado");

botaoNegrito.addEventListener("mousedown", (e) => {
    e.preventDefault();

    document.execCommand("bold");

    if (document.queryCommandState("bold")) {
        botaoNegrito.classList.add("ativo");
    } else {
        botaoNegrito.classList.remove("ativo");
    }
});

botaoItalico.addEventListener("mousedown", (e) => {
    e.preventDefault();
    document.execCommand("italic");

    if (document.queryCommandState("italic")){
        botaoItalico.classList.add("ativo");
    }else {
        botaoItalico.classList.remove("ativo");
    }
});

botaoUnderline.addEventListener("mousedown", (e) => {
    e.preventDefault();
    document.execCommand("underline");

    if (document.queryCommandState("underline")){
        botaoUnderline.classList.add("ativo");
    }else {
        botaoUnderline.classList.remove("ativo");
    }
});

botaoRiscado.addEventListener("mousedown", (e) => {
    e.preventDefault();
    document.execCommand("strikethrough");

    if (document.queryCommandState("strikethrough")){
        botaoRiscado.classList.add("ativo");
    }else {
        botaoRiscado.classList.remove("ativo");
    }
});

const { app } = require("@electron/remote");

// FECHAR NOTA
const botaoFechar = document.getElementById("fechar");
const { getCurrentWindow } = require("@electron/remote");

botaoFechar.addEventListener("click", () => {
    getCurrentWindow().close();
});

const { ipcRenderer } = require("electron");

// ABRIR NOVA NOTA

const botaoNovaNota = document.getElementById("botaomais");

botaoNovaNota.addEventListener("click", () => {
    ipcRenderer.send("nova-nota");
});
