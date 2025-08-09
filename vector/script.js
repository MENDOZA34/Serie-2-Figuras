const btn = document.getElementById('btnCapturar');
const divOriginal = document.getElementById('original');
const divInverso = document.getElementById('inverso');

function capturarDiez(){
  const v = [];
  let i = 0;

  while(i < 10){
    const entrada = prompt(`Ingrese número ${i+1}/10:`);
    if(entrada === null){ alert("No canceles. Debes ingresar los 10 números."); continue; }
    const n = Number(entrada.trim());
    if(Number.isNaN(n)){ alert("Valor no válido. Intenta de nuevo."); continue; }
    v.push(n);
    i++;
  }
  return v;
}

function mostrarVectores(vec){
  let orig = "";
  for(let i=0;i<vec.length;i++){
    orig += (i? ", ":"") + vec[i];
  }
  let inv = "";
  for(const n of [...vec].reverse()){
    inv += (inv? ", ":"") + n;
  }
  divOriginal.textContent = orig;
  divInverso.textContent = inv;
}

btn.addEventListener('click', ()=>{
  const datos = capturarDiez();
  mostrarVectores(datos);
});
