// 1. Variáveis : Criando o array de objetos : 'carrinho'
const carrinho = [
    { nome: 'Teclado Logitech', quantidade: 10, preco: 150.0 },
    { nome: 'Mouse Logitech', quantidade: 5, preco: 85.50 },
    { nome: 'Monitor Samsung', quantidade: 20, preco: 890.00 },
    { nome: 'Headset HyperX', quantidade: 15, preco: 350.00 },
    { nome: 'Webcam Logitech', quantidade: 8, preco: 200.00 },
    { nome: 'Impressora HP', quantidade: 12, preco: 450.00 },
    { nome: 'Roteador TP-Link', quantidade: 25, preco: 220.00 },
    { nome: 'Pen Drive SanDisk', quantidade: 30, preco: 120.00 },
    { nome: 'HD Externo Seagate', quantidade: 18, preco: 400.00 },
    { nome: 'Placa de Vídeo NVIDIA', quantidade: 7, preco: 1500.00 },
    { nome: 'Processador Intel', quantidade: 10, preco: 800.00 },
    { nome: 'Memória RAM Corsair', quantidade: 20, preco: 300.00 },
    { nome: 'Fonte de Alimentação EVGA', quantidade: 15, preco: 250.00 },
    { nome: 'Gabinete Cooler Master', quantidade: 10, preco: 400.00 },
    { nome: 'SSD Samsung', quantidade: 25, preco: 350.00 },

];

// 2. Variavéis para armazenar os totais 
let valorBruto = 0;

// 3. Laço de Repetição para calcular o total 
// Percorremos cada item da array 'carrinho'
for (let i = 0; i < carrinho.length; i++) {
    // Calculamos o subtotal do item (quantidade * preço)
    let subtotalItem = carrinho[i].quantidade * carrinho[i].preco;

    // Somamos ao valor Bruto Total
    valorBruto += subtotalItem;

    // Mostrar no console o cálculo de cada linha
    console.log(`${carrinho[i].nome}: ${carrinho[i].quantidade} x R$ ${carrinho[i].preco.toFixed(2)} = R$ ${subtotalItem.toFixed(2)}`);
}

// 4. Variáveis para o cálculo financeiro
let porcentagemDesconto = 0;
let valorDesconto = 0;
let valorFinal = 0;

// 5. Estrutura de Decisão ( A lógica do desconto )
if (valorBruto > 5000) {
    porcentagemDesconto = 15;
    valorDesconto = valorBruto  * 0.15; // 15% de desconto
} else if (valorBruto > 2000 && valorBruto <= 5000) {
    porcentagemDesconto = 5;
    valorDesconto = valorBruto * 0.05; // 5% de desconto
} else {
    porcentagemDesconto = 0;
    valorDesconto = 0; // Sem desconto
}

valorFinal = valorBruto - valorDesconto;

// 6. Saida do Recibo final
console.log("------------------------------------");
console.log(`VALOR BRUTO: R$ ${valorBruto.toFixed(2)}`);
console.log(`DESCONTO APLICADO: ${porcentagemDesconto}% (R$ ${valorDesconto.toFixed(2)})`);
console.log(`VALOR FINAL A PAGAR: R$ ${valorFinal.toFixed(2)}`);

// Bônus: Regra de Frete Grátis
if (valorFinal > 150) {
    console.log("Parabéns! Você ganhou frete grátis!");
} else {
    console.log("Valor final abaixo de R$ 150,00. Frete não gratuito.");

}
console.log("-------------------");

// Bônus: Regra de Parcelamento
if (valorFinal > 1000) {
    console.log("Opção de parcelamento disponível: 3x sem juros");
}

console.log("---");
console.log('Valor Bruto Total: R$ ' + valorBruto.toFixed(2));