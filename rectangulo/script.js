function perimetroRect(a,b){ return 2*(a+b); }
function areaRect(a,b){ return a*b; }

function calcular(){
  const a = parseFloat(document.getElementById('base').value);
  const b = parseFloat(document.getElementById('altura').value);
  if([a,b].some(v => isNaN(v) || v<=0)){
    document.getElementById('resPerimetro').textContent = "Ingrese base y altura válidas.";
    document.getElementById('resArea').textContent = "";
    return;
  }
  document.getElementById('resPerimetro').textContent = `Perímetro: ${perimetroRect(a,b).toFixed(2)} u`;
  document.getElementById('resArea').textContent = `Área: ${areaRect(a,b).toFixed(2)} u²`;
}
