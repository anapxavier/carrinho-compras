let totalGeral = 0
limpar();

function limparCampo() {
    quantidade = document.getElementById('quantidade');
    quantidade.value = '';
    }

function adicionar() {
    //recuperar valores: produto, qtd e valor
    let produto = document.getElementById('produto').value;
    let nomeProduto = produto.split('-')[0];
    let valorUnitario = produto.split('R$')[1];
    let quantidade = document.getElementById('quantidade').value;
    if (isNaN(quantidade) || quantidade > 100) {
        alert('Atenção! Limite de 100 unidades por produto!');
        return;
    }
    //calcular o preço (subtotal)
    let preco = quantidade * valorUnitario;
    //adicionar no carrinho
    let carrinho = document.getElementById('lista-produtos');
    carrinho.innerHTML = carrinho.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${preco}</span>
        </section>`;    
    //atualizar o valor total da compra
    totalGeral = totalGeral + preco;
    let campoTotal = document.getElementById('valor-total');
    campoTotal.textContent = `R$ ${totalGeral}`;
    limparCampo();
}


function limpar() {
    document.getElementById('lista-produtos').innerHTML = '';
    campoTotal = document.getElementById('valor-total').textContent = 'R$ 0,00';
    totalGeral = 0;
    limparCampo();
}