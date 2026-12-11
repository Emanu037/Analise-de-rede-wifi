const comodosPadrao = ['Sala do Suporte', 'Sala do Desenvolvimento', 'Sala de Reuniões'];
let comodos = JSON.parse(localStorage.getItem('comodos'));
let medicoes = JSON.parse(localStorage.getItem('medicoes')) || [];

if (!Array.isArray(comodos) || comodos.length === 0) {
  comodos = [...comodosPadrao];
  localStorage.setItem('comodos', JSON.stringify(comodos));
}

function salvarDados() {
  localStorage.setItem('comodos', JSON.stringify(comodos));
  localStorage.setItem('medicoes', JSON.stringify(medicoes));
}

function showSection(id) {
  document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  atualizarComodos();
  atualizarMedicoes();
}

function adicionarComodo() {
  const nome = document.getElementById('novoComodo').value.trim();
  if (nome && !comodos.includes(nome)) {
    comodos.push(nome);
    salvarDados();
    atualizarComodos();
    document.getElementById('novoComodo').value = '';
  } else {
    alert('Cômodo já existe ou nome inválido.');
  }
}

function atualizarComodos() {
  const lista = document.getElementById('listaComodos');
  const select = document.getElementById('selectComodo');
  lista.innerHTML = '';
  select.innerHTML = '';
  comodos.forEach((nome, index) => {
    // Select
    const option = document.createElement('option');
    option.textContent = nome;
    select.appendChild(option);

    // Lista
    const li = document.createElement('li');
    li.classList.add('comodoItem');
    li.innerHTML = `
      <span>${nome}</span>
      <span>
        <button onclick="editarComodo(${index})">✏️</button>
        <button onclick="excluirComodo(${index})">🗑️</button>
      </span>
    `;
    lista.appendChild(li);
  });
}

function editarComodo(index) {
  const novoNome = prompt("Digite o novo nome do cômodo:", comodos[index]);
  if (novoNome && !comodos.includes(novoNome)) {
    const antigoNome = comodos[index];
    comodos[index] = novoNome;
    medicoes.forEach(m => {
      if (m.comodo === antigoNome) m.comodo = novoNome;
    });
    salvarDados();
    atualizarComodos();
    atualizarMedicoes();
  } else {
    alert('Nome inválido ou já existente.');
  }
}

function excluirComodo(index) {
  const nome = comodos[index];
  if (confirm(`Excluir o cômodo "${nome}" e todas suas medições?`)) {
    comodos.splice(index, 1);
    medicoes = medicoes.filter(m => m.comodo !== nome);
    salvarDados();
    atualizarComodos();
    atualizarMedicoes();
  }
}

function salvarMedicao() {
  const comodo = document.getElementById('selectComodo').value;
  const sinal24 = parseFloat(document.getElementById('sinal24').value);
  const sinal5 = parseFloat(document.getElementById('sinal5').value);
  const vel24 = parseFloat(document.getElementById('vel24').value);
  const vel5 = parseFloat(document.getElementById('vel5').value);
  const interf = parseFloat(document.getElementById('interf').value);

  if (isNaN(sinal24) || isNaN(sinal5) || isNaN(vel24) || isNaN(vel5) || isNaN(interf)) {
    alert("Todos os valores devem ser numéricos.");
    return;
  }

  const medicao = {
    id: Date.now(),
    comodo, sinal24, sinal5, vel24, vel5, interf,
    data: new Date().toLocaleString()
  };

  medicoes.push(medicao);
  salvarDados();
  atualizarMedicoes();

  // Limpa campos
  document.getElementById('sinal24').value = '';
  document.getElementById('sinal5').value = '';
  document.getElementById('vel24').value = '';
  document.getElementById('vel5').value = '';
  document.getElementById('interf').value = '';
}

function atualizarMedicoes() {
  const lista = document.getElementById('listaMedicoes');
  lista.innerHTML = '';

  medicoes.forEach(m => {
    const li = document.createElement('li');
    li.classList.add('medicao');

    li.innerHTML = `
      <span>
        <strong>${m.comodo}</strong><br>
        2.4GHz: ${m.sinal24} dBm / ${m.vel24} Mbps<br>
        5GHz: ${m.sinal5} dBm / ${m.vel5} Mbps<br>
        Interferência: ${m.interf}<br>
        Medido em: ${m.data}
      </span>
      <span>
        <button onclick="editarMedicao(${m.id})">✏️</button>
        <button onclick="exibirGrafico(${m.id})">📈</button>
        <button onclick="excluirMedicao(${m.id})">🗑️</button>
      </span>
    `;
    lista.appendChild(li);
  });
}

function editarMedicao(id) {
  const med = medicoes.find(m => m.id === id);
  if (!med) return;

  document.getElementById('selectComodo').value = med.comodo;
  document.getElementById('sinal24').value = med.sinal24;
  document.getElementById('sinal5').value = med.sinal5;
  document.getElementById('vel24').value = med.vel24;
  document.getElementById('vel5').value = med.vel5;
  document.getElementById('interf').value = med.interf;

  excluirMedicao(id);
}

function excluirMedicao(id) {
  medicoes = medicoes.filter(m => m.id !== id);
  salvarDados();
  atualizarMedicoes();
}

window.onload = () => {
  atualizarComodos();
  atualizarMedicoes();
}

function exibirGrafico(id) {
  const med = medicoes.find(m => m.id === id);
  if (!med) return;

  const ctx = document.getElementById('graficoCanvas').getContext('2d');
  document.getElementById('graficoContainer').style.display = 'block';

  if (window.graficoAtual) window.graficoAtual.destroy();

  window.graficoAtual = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Sinal 2.4GHz', 'Sinal 5GHz', 'Interferência', 'Velocidade 2.4GHz', 'Velocidade 5GHz'],
      datasets: [{
        label: `Medição - ${med.comodo} (${med.data})`,
        data: [med.sinal24, med.sinal5, med.interf, med.vel24, med.vel5],
        backgroundColor: [
          '#c084fc', '#a78bfa', '#f472b6', '#34d399', '#60a5fa'
        ]
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}

function fecharGrafico() {
  document.getElementById('graficoContainer').style.display = 'none';
}