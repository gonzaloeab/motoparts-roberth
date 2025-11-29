const items = [
  ['piston', 'Piston - Bs. 140'],
  ['freno', 'Disco de freno - Bs. 220'],
  ['bujia', 'Bujía - Bs. 75'],
  ['filtro', 'Filtro de aceite - Bs. 140'],
  ['foco', 'Foco LED - Bs. 118'],
  ['espejo', 'Espejo - Bs. 100'],
  ['manubrio', 'Manubrio - Bs. 210'],
  ['pastillas', 'Pastillas de freno - Bs. 90'],
  ['cadena', 'Transmisión - Bs. 180'],
  ['llanta', 'Llanta - Bs. 300']
];
const cont = document.getElementById('catalogo');
items.forEach(i=>{
  const div=document.createElement('div');
  div.className='item';
  div.innerHTML=`<img src="img/${i[0]}.png" width="180"><h3>${i[1]}</h3>`;
  cont.appendChild(div);
});