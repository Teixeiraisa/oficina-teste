// ── pec.js | Cadastro de Peças ──────────────────────────────────────────────

const CHAVE = 'pecas'; // nome da chave onde os dados ficam guardados no navegador

// Lê as peças salvas (se não tiver nada, retorna lista vazia)
function carregarPecas() {
  return JSON.parse(localStorage.getItem(CHAVE) || '[]');
}

// Grava a lista atualizada no navegador
function salvarPecas(lista) {
  localStorage.setItem(CHAVE, JSON.stringify(lista));
}

// Apaga a tela e redesenha todos os cards de peças
function renderizarPecas() {
  const display = document.getElementById('display');
  display.innerHTML = '';

  carregarPecas().forEach(function(p, index) {
    const card = document.createElement('div');
    card.style.cssText = 'border:1px solid #ccc; border-radius:8px; padding:12px; margin-bottom:10px;';
    card.innerHTML = `
      <strong>📦 ${p.nome}</strong> — ${p.marca}<br>
      Categoria: ${p.categoria} | Qtd: ${p.qtd} | Custo: R$ ${p.custo}<br>
      Fornecedor: ${p.fornec}
      <br><button onclick="removerPeca(${index})" style="margin-top:6px; font-size:12px;">🗑 Remover</button>
    `;
    display.appendChild(card);
  });
}

// Remove a peça pelo índice, salva e redesenha
function removerPeca(index) {
  const lista = carregarPecas();
  lista.splice(index, 1);
  salvarPecas(lista);
  renderizarPecas();
}

// Quando o formulário é enviado: pega os dados, salva e redesenha
document.querySelector('form').addEventListener('submit', function(e) {
  e.preventDefault();

  const novaPeca = {
    nome:      document.querySelector('[name="nome"]').value,
    marca:     document.querySelector('[name="marca"]').value,
    categoria: document.querySelector('[name="categoria"]').value,
    qtd:       document.querySelector('[name="quantidade"]').value,
    custo:     parseFloat(document.querySelector('[name="custo_unitario"]').value).toFixed(2),
    fornec:    document.querySelector('[name="fornecedor"]').value,
  };

  const lista = carregarPecas();
  lista.push(novaPeca);
  salvarPecas(lista);
  renderizarPecas();
  this.reset();
});

// Mostra as peças já salvas ao abrir a página
renderizarPecas();
