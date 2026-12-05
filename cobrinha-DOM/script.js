const mapa = document.getElementById("mapa");
const [width, height] = [30, 20];
const cobra = [[10, 15], [10, 16]];
let celulas = [];

let matriz = Array.from({length: height}, () => new Array(width).fill(0));
let running = true;

/*Regras:
 * Chao = 0, Cobra = 1, Comida = 2
 */

function initMapa(){
  for (let i = 0; i < height; i++){
    celulas[i] = [];
    for (let j = 0; j < width; j++){
      let chao = document.createElement("div");
      chao.classList.add("celula");
      mapa.appendChild(chao);
      celulas[i][j] = chao;
    }
  }
}

function updMapa(){
  matriz.forEach(linha => linha.fill(0));
  //logica do tomate
  cobra.forEach(([i, j]) => matriz[i][j] = 1);
}

function renderMapa(){
  const [I, J] = cobra[cobra.length - 1];

  for (let i = 0; i < height; i++){
    for (let j = 0; j < width; j++){
      celulas[i][j].className = "celula";
      if (matriz[i][j] === 1){ 
        celulas[i][j].classList.add("cobra");
        if (i === I && j === J)
          celulas[i][j].classList.add("cabeca");
      }
      else if (matriz[i][j] === 2)
        celulas[i][j].classList.add("comida");
    }
  }
}

let direcao = 'd';

document.addEventListener("keydown", (event) =>{
  if (['w', 'd', 'a', 's'].includes(event.key))
    direcao = event.key;
  else return;
});

function caminhar(){
  let [i, j] = cobra[cobra.length - 1];

  if (direcao === 'w') i--;
  else if (direcao === 's') i++;
  else if (direcao === 'a') j--;
  else if (direcao === 'd') j++;

  i = (i + height) % height;
  j = (j + width) % width;

  cobra.push([i, j]);
  cobra.shift();

  updMapa();
  renderMapa();
}

initMapa();
updMapa();
renderMapa();

setInterval(() => {
  if (running) {
    caminhar();
  }
}, 200);

const encerrar = document.getElementById("stop");
encerrar.addEventListener("click", () => {
  running = !running;
  encerrar.textContent = running? "Encerrar" : "Retomar";
});
