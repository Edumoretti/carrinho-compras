// ...existing code...
let totalGeral = 0;
limpar();

function parseBR(str){
    if(!str) return 0;
    return parseFloat(str.replace(',', '.').trim()) || 0;
}

function formatBR(num){
    return Number(num).toFixed(2).replace('.', ',');
}

function adicionar() {
    let produto = document.getElementById('produto').value;
    let nomeProduto = (produto.split('-')[0] || '').trim();
    let valorUnitarioRaw = (produto.split('R$')[1] || '0');
    let valorUnitario = parseBR(valorUnitarioRaw);

    let quantidade = Number(document.getElementById('quantidade').value) || 0;
    let preco = quantidade * valorUnitario;

    let carrinho = document.getElementById('lista-produtos');
    carrinho.innerHTML = carrinho.innerHTML + `<section class="carrinho__produtos__produto">
    <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$ ${formatBR(preco)}</span>
  </section>`;

    totalGeral = totalGeral + preco;
    let campoTotal = document.getElementById('valor-total');
    campoTotal.textContent = `R$ ${formatBR(totalGeral)}`;
    document.getElementById('quantidade').value = 0;
}

function limpar() {
    totalGeral = 0;
    document.getElementById('lista-produtos').innerHTML = '';
    document.getElementById('valor-total').textContent = 'R$ 0,00';
}
// ...existing code...