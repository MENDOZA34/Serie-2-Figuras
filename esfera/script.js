const PI = 3.1416;
function areaEsfera(r){ return 4*PI*r*r; }

function calcular(){
  const r = parseFloat(document.getElementById('radio').value);
  if(isNaN(r) || r<=0){
    document.getElementById('resArea').textContent = "Ingrese un radio válido.";
    return;
  }
  document.getElementById('resArea').textContent = `Área: ${areaEsfera(r).toFixed(2)} u²`;
}
