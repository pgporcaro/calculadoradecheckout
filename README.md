# 🛒 Sistema de Checkout e Automação de Descontos

Este projeto simula o motor de cálculo de um e-commerce ou sistema de PDV (Ponto de Venda). Ele processa um carrinho de compras complexo, calcula subtotais baseados em volume de itens e aplica regras de negócio para descontos progressivos.

## 💼 O Problema de Negócio (A Dor)
Pequenas e médias empresas perdem tempo e cometem erros humanos ao calcular manualmente descontos por volume ou promoções sazonais. Este script automatiza:
1.  **Cálculo de Subtotais**: Multiplicação automática de `Quantidade x Preço`.
2.  **Escalabilidade**: Processamento de grandes listas de produtos (Arrays de Objetos).
3.  **Fidelização**: Gatilhos automáticos de desconto para aumentar o ticket médio.

## 🛠️ Tecnologias e Conceitos
* **JavaScript ES6+**: Uso de Template Strings e manipulação de Arrays.
* **Lógica de Acumulação**: Uso de operadores de atribuição aritmética (`+=`).
* **Estruturas de Repetição**: Laço `for` para varredura dinâmica de inventário.
* **Condicionais Compostas**: Implementação de faixas de desconto (`if/else if`).

## 📊 Regras de Desconto Implementadas
| Valor Total Bruto | Desconto Aplicado |
| :--- | :--- |
| Acima de R$ 5.000,00 | 10% de Desconto |
| Entre R$ 2.000,01 e R$ 5.000,00 | 5% de Desconto |
| Abaixo de R$ 2.000,00 | Sem Desconto |

## 🚀 Como Executar
1. Clone o repositório.
2. Certifique-se de ter o Node.js instalado.
3. No terminal, execute:
   ```bash
   node index.js