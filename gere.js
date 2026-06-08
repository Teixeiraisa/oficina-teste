// ── gere.js | Gerência Financeira ───────────────────────────────────────────

const CHAVE = 'movimentacoes'; // nome da chave onde os dados ficam guardados no navegador

// Lê as movimentações salvas (se não tiver nada, retorna lista vazia)
function carregarMovs() {
  return JSON.parse(localStorage.getItem(CHAVE) || '[]');
}

// Grava a lista atualizada no navegador
function salvarMovs(lista) {
  localStorage.setItem(CHAVE, JSON.stringify(lista));
}

// Soma receitas e despesas e calcula o lucro
function calcularTotais(lista) {
  let receita = 0, despesa = 0;
  lista.forEach(function(m) {
    if (m.tipo === 'receita') receita += m.valor;
    else                      despesa += m.valor;
  });
  return { receita, despesa, lucro: receita - despesa };
}

// Atualiza os 3 números no topo da página (receita, despesa, lucro)
function atualizarStats(totais) {
  const stats = document.querySelectorAll('.stat strong');
  if (stats.length >= 3) {
    stats[0].textContent = 'R$ ' + totais.receita.toFixed(2);
    stats[1].textContent = 'R$ ' + totais.despesa.toFixed(2);
    stats[2].textContent = 'R$ ' + totais.lucro.toFixed(2);
  }
}

// Apaga a tela, recalcula os totais e redesenha todos os cards
function renderizarMovs() {
  const display = document.getElementById('display-financeiro');
  if (!display) return;
  display.innerHTML = '';

  const lista = carregarMovs();
  atualizarStats(calcularTotais(lista)); // atualiza o resumo no topo

  lista.forEach(function(m, index) {
    const emoji = m.tipo === 'receita' ? '💰' : '💸';
    const card = document.createElement('div');
    card.style.cssText = 'border:1px solid #ccc; border-radius:8px; padding:12px; margin-bottom:10px;';
    card.innerHTML = `
      ${emoji} <strong>${m.desc}</strong> — R$ ${m.valor.toFixed(2)} (${m.tipo})
      <br><button onclick="removerMov(${index})" style="margin-top:6px; font-size:12px;">🗑 Remover</button>
    `;
    display.appendChild(card);
  });
}

// Remove a movimentação pelo índice, salva e redesenha
function removerMov(index) {
  const lista = carregarMovs();
  lista.splice(index, 1);
  salvarMovs(lista);
  renderizarMovs();
}

// Roda quando a página termina de carregar
document.addEventListener('DOMContentLoaded', function() {

  // Cria a seção de lançamento financeiro e injeta no HTML
  const secao = document.createElement('section');
  secao.className = 'card';
  secao.innerHTML = `
    <h2>Lançar movimentação</h2>
    <form id="form-financeiro" class="form">
      <input type="text" id="desc" placeholder="Descrição (ex: venda de serviço, compra de peça)" required>
      <select id="tipo">
        <option value="receita">Receita</option>
        <option value="despesa">Despesa</option>
      </select>
      <input type="number" id="valor" step="0.01" placeholder="Valor (R$)" required>
      <button type="submit">Registrar</button>
    </form>
    <div id="display-financeiro"></div>
  `;
  document.querySelector('.container').appendChild(secao);

  // Quando o formulário é enviado: pega os dados, salva e redesenha
  document.getElementById('form-financeiro').addEventListener('submit', function(e) {
    e.preventDefault();

    const nova = {
      desc:  document.getElementById('desc').value,
      tipo:  document.getElementById('tipo').value,
      valor: parseFloat(document.getElementById('valor').value),
    };

    const lista = carregarMovs();
    lista.push(nova);
    salvarMovs(lista);
    renderizarMovs();
    this.reset();
  });

  // Mostra as movimentações já salvas ao abrir a página
  renderizarMovs();
});
// ── Veículos e Peças na Gerência ─────────────────────────────────────────

function renderizarVeiculosGerencia() {
  const display = document.getElementById('display-veiculos-gerencia');
  if (!display) return; // sai se não estiver na página da gerência
  const lista = JSON.parse(localStorage.getItem('veiculos') || '[]');

  if (lista.length === 0) {
    display.innerHTML = '<p style="color:#888;">Nenhum veículo cadastrado ainda.</p>';
    return;
  }

  display.innerHTML = '';
  lista.forEach(function(v) {
    const emoji = v.prioridade === 'Alta' ? '🔴' : v.prioridade === 'Normal' ? '🟡' : '🟢';
    const card = document.createElement('div');
    card.style.cssText = 'border:1px solid #ccc; border-radius:8px; padding:12px; margin-bottom:10px;';
    card.innerHTML = `
      <strong>🚗 ${v.modelo}</strong> — Placa: ${v.placa}<br>
      Cliente: ${v.cliente}<br>
      Problema: ${v.problema}<br>
      Status: ${v.status} | Prioridade: ${emoji} ${v.prioridade}
    `;
    display.appendChild(card);
  });
}

function renderizarPecasGerencia() {
  const display = document.getElementById('display-pecas-gerencia');
  if (!display) return; // sai se não estiver na página da gerência
  const lista = JSON.parse(localStorage.getItem('pecas') || '[]');

  if (lista.length === 0) {
    display.innerHTML = '<p style="color:#888;">Nenhuma peça cadastrada ainda.</p>';
    return;
  }

  display.innerHTML = '';
  lista.forEach(function(p) {
    const card = document.createElement('div');
    card.style.cssText = 'border:1px solid #ccc; border-radius:8px; padding:12px; margin-bottom:10px;';
    card.innerHTML = `
      <strong>📦 ${p.nome}</strong> — ${p.marca}<br>
      Categoria: ${p.categoria} | Qtd: ${p.qtd} | Custo: R$ ${p.custo}<br>
      Fornecedor: ${p.fornec}
    `;
    display.appendChild(card);
  });
}

renderizarVeiculosGerencia();
renderizarPecasGerencia();