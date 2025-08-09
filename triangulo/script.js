function areaTriangulo(b,h){ return (b*h)/2; }

function calcular(){
  const b = parseFloat(document.getElementById('base').value);
  const h = parseFloat(document.getElementById('altura').value);
  if([b,h].some(v => isNaN(v) || v<=0)){
    document.getElementById('resArea').textContent = "Ingrese base y altura válidas.";
    return;
  }
  document.getElementById('resArea').textContent = `Área: ${areaTriangulo(b,h).toFixed(2)} u²`;
}
