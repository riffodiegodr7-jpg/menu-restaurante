import './style.css'

// Para la demo: cambia un precio aquí, guarda y haz commit.
const menu = [
  { plato: 'Cazuela de vacuno', precio: 8900 },
  { plato :'pizza', precio: 5000},
  { plato: 'completo', precio: 2000},
  { plato: 'ensalada', precio: 2000},
  { plato: 'cazuela', precio: 3500},
  { plato: 'kutten', precio: 2000},
  { plato: 'lomo', precio: 7000},
  { plato: 'chorrillana', precio: 2000},
  { plato: 'agua mineral', precio: 1000},
  { plato: 'empanada de pino', precio: 2500},
  { plato: 'pie de limon', precio: 3000},
  { plato: 'te', precio: 1000},
  { plato: 'cafe', precio: 1800},
  { plato: 'jugo natural', precio : 500},
  { plato: 'empanada de queso', precio: 2800},
  { plato: 'sopaipillas pasadas', precio: 3500},
  { plato: 'humitas', precio: 3500},
  { plato: 'Pastel de choclo', precio: 2000 },
  { plato: 'Porotos granados', precio: 6900 },
  { plato: 'Sopaipillas (6)', precio: 3000 },
  { plato: 'empanada de pino', precio: 3500 },
  { plato: 'mote con huesillo', precio: 2000},
]

const horario = 'Lunes a domingo, 11:00 a 23:00'
const version = 'v2.14.0'

const clp = (n) => n.toLocaleString('es-CL', { style: 'currency', currency: 'CLP' })

document.querySelector('#app').innerHTML = `
  <header>
    <h1>Restaurante El Fogón</h1>
    <p class="horario">${horario}</p>
  </header>
  <main>
    <h2>Menú</h2>
    <ul class="menu">
      ${menu.map((m) => `<li><span>${m.plato}</span><span>${clp(m.precio)}</span></li>`).join('')}
    </ul>
  </main>
  <footer>Versión ${version}</footer>
`
