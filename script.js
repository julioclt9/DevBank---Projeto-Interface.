const card = document.querySelector(".credit-card");

card.addEventListener("mousemove",(e)=>{

let rect = card.getBoundingClientRect();

let x = e.clientX - rect.left;
let y = e.clientY - rect.top;

let centerX = rect.width/2;
let centerY = rect.height/2;

let rotateX = -(y-centerY)/18;
let rotateY = (x-centerX)/18;

card.style.transform = `
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
scale(1.05)
`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="rotateX(0) rotateY(0)";

});

// abrir tela pix

function openPix(){

document.getElementById("pixPage").classList.add("active");

}

// fechar tela pix

function closePix(){

document.getElementById("pixPage").classList.remove("active");

}

function openPix(){

document.getElementById("pixPage").classList.add("active");

}

function closePix(){

document.getElementById("pixPage").classList.remove("active");

}

function openPix(){

document.getElementById("pixPage").classList.add("active");

}

function closePix(){

document.getElementById("pixPage").classList.remove("active");

}


function openTransfer(){

document.getElementById("transferPage").classList.add("active");

}

function openCopy(){

document.getElementById("copyPage").classList.add("active");

}

function openQR(){

document.getElementById("qrPage").classList.add("active");

}


function abrirValor(){

let chave = document.getElementById("chavePix").value;

document.getElementById("confirmChave").innerText =
"Chave Pix: " + chave;

document.getElementById("transferPage").classList.remove("active");

document.getElementById("valorPage").classList.add("active");

}


function confirmarPix(){

let valor = document.getElementById("valorPix").value;

document.getElementById("confirmValor").innerText =
"Valor: R$ " + valor;

document.getElementById("valorPage").classList.remove("active");

document.getElementById("confirmPage").classList.add("active");

}


function enviarPix(){

alert("Pix enviado com sucesso!");

document.getElementById("confirmPage").classList.remove("active");

}


function backPix(){

document.querySelectorAll(".pix-subpage").forEach(p => {

p.classList.remove("active");

});

}