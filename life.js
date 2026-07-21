const world = document.getElementById('world');

function setup() {
  for (let y = -50; y <= 50; y++) {
    const row = document.createElement('tr');
    world.appendChild(row);
    for (let x = -50; x <= 50; x++) {
      row.appendChild(document.createElement('td'));
    }
  }
}

function show(pop) {
  for (const coord of pop) {
    const [x, y] = coord.split(',').map(Number);
    if (x >= -50 && x <= 50 && y >= -50 && y <= 50) {
      const cell = world.children.item(50 - y).children.item(50 + x);
      cell.style.backgroundColor = '#222';
    }
  }
}

function hide(pop) {
  for (const coord of pop) {
    const [x, y] = coord.split(',').map(Number);
    if (x >= -50 && x <= 50 && y >= -50 && y <= 50) {
      const cell = world.children.item(50 - y).children.item(50 + x);
      cell.style.backgroundColor = null;
    }
  }
}

function advance(pop) {
  const newpop = new Set();
  for (const coord of pop) {
    const [x, y] = coord.split(',').map(Number);
    for (let dx = -1; dx <= 1; ++dx) {
      for (let dy = -1; dy <= 1; ++dy) {
        newpop.add(`${x+dx},${y+dy}`);
      }
    }
  }
  for (const coord of newpop) {
    const [x, y] = coord.split(',').map(Number);
    let neighbors = 0;
    for (let dx = -1; dx <= 1; ++dx) {
      for (let dy = -1; dy <= 1; ++dy) {
        if (!(dx === 0 && dy === 0) && pop.has(`${x+dx},${y+dy}`)) {
          neighbors++;
        }
      }
    }
    if (!(neighbors === 3 || (pop.has(coord) && neighbors === 2))) {
      newpop.delete(coord);
    }
  }
  return newpop;
}

document.addEventListener('DOMContentLoaded', () => {
  let pop = new Set(['0,1', '1,1', '-1,0', '0,0', '0,-1']);
  setup('world');
  show(pop);
  setInterval(() => {
    hide(pop);
    pop = advance(pop);
    show(pop);
  }, 200);
}, false);
