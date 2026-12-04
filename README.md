# Simulador de capital de giro

Simulador de empréstimos em TypeScript com interface responsiva em português. Compare a aplicação de juros e correção monetária em cinco modalidades e acompanhe cada parcela até a quitação. Os cálculos rodam no navegador.

## O que o cliente pediu

- Informar o valor do empréstimo em reais, a taxa anual de juros, o número de parcelas e o mês e ano da concessão.
- Escolher uma das cinco modalidades pré ou pós-fixadas descritas no e-book de capital de giro.
- Informar a taxa mensal de correção monetária nas modalidades C, D e E.
- Considerar a liberação no primeiro dia do mês da concessão. A primeira parcela vence no dia 1 do mês seguinte, e as demais também vencem no dia 1.
- Usar a mesma amortização em todas as parcelas, com juros compostos por dias corridos em base anual de 365 dias e correção mensal em base de 30 dias.
- Entregar um projeto em TypeScript, com interface responsiva e código no GitHub.

## O que o simulador oferece

- Formulário com a descrição da modalidade escolhida e taxa de correção usada nas modalidades C, D e E.
- Comparativo das cinco modalidades com os mesmos dados de entrada, incluindo total a pagar, primeira e última parcela e diferença em relação ao menor total.
- Links que reabrem uma simulação com os campos preenchidos, inclusive modalidade e custos adicionais.
- Relatório completo formatado para impressão e para salvar em PDF pelo navegador.
- Custos adicionais em reais, pagos na concessão ou em cada parcela.
- Resumo com total a pagar, amortização mensal, juros, correção, encargos totais e valores da primeira e da última parcela.
- Gráfico com controle deslizante para consultar o saldo devedor entre a concessão e a quitação.
- Cronograma com vencimento, dias do período, parcela, amortização, juros, correção e saldo após o pagamento.
- Filtro por ano de vencimento e exportação de todas as parcelas em CSV. O arquivo também inclui os dias acumulados.

## Glossário

| Termo | Significado no simulador |
| --- | --- |
| Capital de giro | Recursos usados para financiar as despesas do ciclo operacional de uma empresa, como estoque, fornecedores e folha de pagamento. |
| Principal | Valor originalmente emprestado, antes de juros e correção. |
| Concessão | Data em que o dinheiro é liberado. A simulação usa o dia 1 do mês informado. |
| Vencimento | Data prevista para o pagamento de cada parcela. |
| Amortização | Parte da parcela que devolve o principal e reduz o saldo devedor. |
| Amortização constante | Divisão do principal pelo número de parcelas. A amortização é a mesma durante todo o cronograma, embora os encargos e o valor da parcela possam variar. |
| Saldo devedor inicial | Principal em aberto antes da amortização do mês. Serve de base para os juros nas modalidades A, C e E. |
| Saldo devedor final | Principal em aberto após a amortização do mês. Chega a zero na última parcela. |
| Parcela | Valor pago no vencimento. É a soma de amortização, juros e correção, quando aplicável. |
| Taxa anual de juros | Percentual informado para 365 dias. Por exemplo, informe 18 para representar 18% ao ano. |
| Juros compostos | Cálculo exponencial que aplica uma taxa equivalente ao prazo em dias. |
| Taxa mensal de correção | Percentual informado para 30 dias, aplicável nas modalidades pós-fixadas. A projeção usa a taxa informada ao longo do cronograma. |
| Correção monetária | Encargo calculado com a taxa mensal sobre a base e o prazo definidos pela modalidade. |
| Dias corridos | Dias do calendário, incluindo fins de semana e feriados. Um fevereiro bissexto tem 29 dias. |
| Dias do período | Tempo entre o evento anterior e o vencimento. Para a primeira parcela, começa na concessão. |
| Dias acumulados | Tempo total entre a concessão e o vencimento da parcela. |
| Pré-fixado | Modalidade A ou B, com juros à taxa informada na simulação. |
| Pós-fixado | Modalidade C, D ou E, que combina juros com correção monetária. O campo mensal representa uma hipótese de projeção. |
| Encargos totais | Soma dos juros, da correção e dos custos adicionais da operação. |
| Custos adicionais | Valores avulsos de tarifas, tributos ou outras despesas, informados diretamente em reais. |
| Custo na concessão | Valor pago uma vez, na data de liberação. Entra no total do contrato e no resumo do ano da concessão. |
| Custo por parcela | Valor fixo somado a cada pagamento mensal. |
| Total a pagar | Soma das parcelas e do custo pago na concessão, antes do arredondamento de exibição. |
| CSV | Arquivo de texto tabular separado por ponto e vírgula, com vírgula decimal e codificação UTF-8. Pode ser aberto no Excel ou importado no Google Sheets. |

## Fórmulas e modalidades

A fórmula exponencial usada para cada encargo é `base × [(1 + taxa)^(dias / período) − 1]`. Divida o percentual informado por 100 para obter a taxa da fórmula. O período é 365 para juros anuais e 30 para correção mensal.

Em cada vencimento, o saldo antes do pagamento é o principal menos as amortizações anteriores. A parcela do mês soma a amortização, os encargos calculados na tabela a seguir e o custo fixo por parcela, quando informado.

| Opção | Modalidade | Base e prazo dos juros | Base e prazo da correção |
| --- | --- | --- | --- |
| A | Pré-fixado com juros sobre saldo devedor | Saldo inicial, pelos dias do período | — |
| B | Pré-fixado com juros na parcela | Amortização, pelos dias acumulados | — |
| C | Pós-fixado com juros e correção no saldo devedor | Saldo inicial, pelos dias do período | Saldo inicial mais juros, pelos dias do período |
| D | Pós-fixado com juros e correção na parcela | Amortização, pelos dias acumulados | Amortização mais juros, pelos dias acumulados |
| E | Pós-fixado com juros sobre saldo devedor e correção na parcela | Saldo inicial, pelos dias do período | Amortização mais juros, pelos dias acumulados |

A referência é o e-book de capital de giro enviado com o pedido. Na numeração impressa do arquivo, a fórmula aparece na página 6 e as cinco modalidades nas páginas 9 a 13. Nas modalidades D e E, o cálculo segue os valores demonstrados nas tabelas para determinar a base da correção.

As datas são calculadas em UTC para preservar os dias corridos. Valores são calculados com precisão integral do JavaScript e exibidos com duas casas decimais. A soma dos valores arredondados linha a linha pode diferir por alguns centavos do total calculado com os valores originais. O simulador aceita de 1 a 1.200 parcelas e calcula apenas os encargos informados no formulário.

Os custos adicionais são despesas pagas à parte do principal. Eles entram no fluxo de pagamentos, sem alterar a amortização, os juros, a correção ou o saldo devedor. Para incluir um tributo ou tarifa, informe o valor conhecido. A apuração automática exige alíquotas, bases de cálculo e regras de incidência específicas.

## Comparar, compartilhar e exportar

1. Preencha o formulário e selecione **Calcular parcelas**. A comparação destaca o menor total, incluindo empates nos centavos exibidos. A primeira e a última parcela incluem o custo fixo por parcela. O total a pagar também inclui o custo pago na concessão.
2. Use **Copiar link** para compartilhar a última simulação calculada. Os valores ficam no fragmento da URL e serão visíveis para quem receber o link. Ao abrir o link, o simulador preenche os campos e gera os resultados.
3. Use **Salvar relatório em PDF** e escolha **Salvar como PDF** no diálogo de impressão do navegador. O relatório da modalidade selecionada inclui os dados de entrada, totais e todas as parcelas, independentemente do filtro por ano.
4. Use **Baixar cronograma em CSV** para exportar o fluxo completo. Um custo pago na concessão aparece em uma linha própria quando informado.

## Exemplo reproduzível

Informe R$ 300.000,00, 18% ao ano, 3 parcelas e concessão em janeiro de 2024. Para C, D e E, informe correção de 2% ao mês. Os vencimentos são 01/02, 01/03 e 01/04 de 2024, com períodos de 31, 29 e 31 dias. Cada amortização vale R$ 100.000,00.

| Modalidade | Primeira parcela | Segunda parcela | Terceira parcela | Total |
| --- | ---: | ---: | ---: | ---: |
| A | R$ 104.247,00 | R$ 102.647,46 | R$ 101.415,67 | R$ 308.310,13 |
| B | R$ 101.415,67 | R$ 102.758,14 | R$ 104.212,85 | R$ 308.386,65 |
| C | R$ 110.536,85 | R$ 106.564,02 | R$ 103.512,28 | R$ 320.613,15 |
| D | R$ 103.512,28 | R$ 106.909,57 | R$ 110.664,53 | R$ 321.086,38 |
| E | R$ 106.402,15 | R$ 106.794,42 | R$ 107.694,18 | R$ 320.890,75 |

## Executar localmente

Use Node.js 24 ou superior. O projeto não exige instalação de pacotes. No terminal, dentro da pasta do projeto, execute:

```sh
npm start
```

Abra o [simulador local](http://127.0.0.1:4173).

| Comando | Resultado |
| --- | --- |
| `npm start` | Gera os arquivos estáticos e inicia o servidor local. |
| `npm run build` | Gera os arquivos prontos para hospedagem em `dist/`. |
| `npm test` | Verifica as cinco modalidades, datas e quitação do saldo. |

## Estrutura do projeto

| Arquivo | Responsabilidade |
| --- | --- |
| `src/loan.ts` | Cálculos, validação e calendário de pagamentos. |
| `src/app.ts` | Formulário, resumo, gráfico, filtro e exportação. |
| `index.html` | Estrutura da página. |
| `style.css` | Estilos e regras de responsividade. |
| `scripts/build.mjs` | Geração dos arquivos estáticos. |
| `scripts/serve.mjs` | Servidor de desenvolvimento. |
| `test/loan.test.ts` | Testes automatizados do cálculo. |

## Próximas melhorias

1. **Histórico de cenários.** Salvar propostas no navegador com nome, data e opção de duplicar.
2. **Correção variável por mês.** Aceitar uma série de taxas informada pelo usuário para simular diferentes trajetórias.
3. **Regras específicas para tarifas e tributos.** Automatizar a incidência quando as alíquotas, bases, datas e demais critérios forem definidos.
4. **Despesas financiadas.** Permitir que custos elegíveis sejam incorporados ao saldo inicial, com regras explícitas de amortização e encargos.
5. **Comparação entre propostas.** Comparar cenários com prazos, taxas e valores diferentes, além das modalidades de um mesmo cenário.

