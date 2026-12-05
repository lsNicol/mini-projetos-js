const mapa = document.getElementById("mapa");
const [width, height] = [30, 20];
const cobra = [[10, 15], [10, 16]];
let celulas = [];

let matriz = Array.from({length: height}, () => new Array(width).fill(0));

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
  for (let i = 0; i < height; i++){
    for (let j = 0; j < width; j++){
      celulas[i][j].className = "celula";
      if (matriz[i][j] === 1)
        celulas[i][j].classList.add("cobra");
      else if (matriz[i][j] === 2)
        celulas[i][j].classList.add("comida");
    }
  }
}

let direcao = 'd';

document.addEventListener("keydown", (event) =>{
  let [i, j] = cobra[cobra.length - 1]; 
  if (event.key === 'w') i--;
  else if (event.key === 's') i++;
  else if (event.key === 'a') j--;
  else if (event.key === 'd') j++;
  else return;
  
  i = (i + height) % height;
  j = (j + width) % width;

  cobra.push([i, j]);
  cobra.shift();
  updMapa();
  renderMapa();
});

initMapa();
updMapa();
renderMapa();

