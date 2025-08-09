function perimetroCuadrado(a){ return 4*a; }
function areaCuadrado(a){ return a*a; }

function calcular(){
  const a = parseFloat(document.getElementById('lado').value);
  if(isNaN(a) || a<=0){
    document.getElementById('resPerimetro').textContent = "Ingrese un lado válido.";
    document.getElementById('resArea').textContent = "";
    return;
  }
  document.getElementById('resPerimetro').textContent = `Perímetro: ${perimetroCuadrado(a).toFixed(2)} u`;
  document.getElementById('resArea').textContent = `Área: ${areaCuadrado(a).toFixed(2)} u²`;
}
