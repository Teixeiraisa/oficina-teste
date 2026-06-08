// ── mec.js | Mecânico ────────────────────────────────────────────────────────

const CHAVE = 'veiculos'; // nome da chave onde os dados ficam guardados no navegador

// Lê os veículos salvos (se não tiver nada, retorna lista vazia)
function carregarVeiculos() {
  return JSON.parse(localStorage.getItem(CHAVE) || '[]');
}

// Grava a lista atualizada no navegador
function salvarVeiculos(lista) {
  localStorage.setItem(CHAVE, JSON.stringify(lista));
}

// Apaga a tela e redesenha todos os cards de veículos
function renderizarVeiculos() {
  // Garante que o display existe; se não, cria dentro do último card
  let display = document.getElementById('display-veiculos');
  if (!display) {
    display = document.createElement('div');
    display.id = 'display-veiculos';
    document.querySelector('.card:last-of-type').appendChild(display);
  }
  display.innerHTML = '';

  carregarVeiculos().forEach(function(v, index) {
    // Escolhe o emoji conforme a prioridade
    const emoji = v.prioridade === 'Alta' ? '🔴' : v.prioridade === 'Normal' ? '🟡' : '🟢';

    const card = document.createElement('div');
    card.style.cssText = 'border:1px solid #ccc; border-radius:8px; padding:12px; margin-bottom:10px;';
    card.innerHTML = `
      <strong>🚗 ${v.modelo}</strong> — Placa: ${v.placa}<br>
      Cliente: ${v.cliente}<br>
      Problema: ${v.problema}<br>
      Status: ${v.status} | Prioridade: ${emoji} ${v.prioridade}
      <br><button onclick="removerVeiculo(${index})" style="margin-top:6px; font-size:12px;">🗑 Remover</button>
    `;
    display.appendChild(card);
  });
}

// Remove o veículo pelo índice, salva e redesenha
function removerVeiculo(index) {
  const lista = carregarVeiculos();
  lista.splice(index, 1);
  salvarVeiculos(lista);
  renderizarVeiculos();
}

// Quando o formulário é enviado: pega os dados, salva e redesenha
document.querySelector('form').addEventListener('submit', function(e) {
  e.preventDefault();

  const novoVeiculo = {
    cliente:    document.querySelector('[name="cliente"]').value,
    placa:      document.querySelector('[name="placa"]').value,
    modelo:     document.querySelector('[name="modelo"]').value,
    problema:   document.querySelector('[name="problema"]').value,
    status:     document.querySelector('[name="status"]').value,
    prioridade: document.querySelector('[name="prioridade"]').value,
  };

  const lista = carregarVeiculos();
  lista.push(novoVeiculo);
  salvarVeiculos(lista);
  renderizarVeiculos();
  this.reset();
});

// Mostra os veículos já salvos ao abrir a página
renderizarVeiculos();
