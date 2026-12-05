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

let fruta = [];

function updMapa(){
  matriz.forEach(linha => linha.fill(0));
  matriz[fruta[0]][fruta[1]] = 2;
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
      else if (matriz[i][j] === 2){
        celulas[i][j].classList.add("comida");
      }
    }
  }
}

let direcao = 'd';

document.addEventListener("keydown", (event) =>{
  if (['w', 'd', 'a', 's'].includes(event.key))
    direcao = event.key;
  else return;
});

function carregarFruta(){
  const randomInt = (max, min = 0) =>{
    return Math.floor(Math.random() * (max-min+1)) + min;
  }
  let rI, rJ;
  while (true) {
    rJ = randomInt(width-1);
    rI = randomInt(height-1);
    const bateuNaCobra = cobra.some(([ci, cj]) => ci === rI && cj === rJ);
    if (!bateuNaCobra)
      break;
  }
  fruta = [rI, rJ];
}

function caminhar(){
  let [i, j] = cobra[cobra.length - 1];

  if (direcao === 'w') i--;
  else if (direcao === 's') i++;
  else if (direcao === 'a') j--;
  else if (direcao === 'd') j++;

  i = (i + height) % height;
  j = (j + width) % width;

  if (matriz[i][j] === 2){
    carregarFruta();
  } else{
    cobra.shift();
  }

  cobra.push([i, j]);
  updMapa();
  renderMapa();
}

carregarFruta();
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
