# Capital de Giro

Simulador de empréstimos e laboratório de reestruturação de dívidas em TypeScript. Os cálculos rodam no navegador. A aplicação usa arquivos locais para fotos e marcas e dispensa cadastro, banco de dados e serviços externos.

![Simulador com formulário, parcelas e evolução do saldo](docs/simulador.jpg)

## Estudos de caso

![Seletor de empresas e comparação de caixa](docs/casos.jpg)

Na aba **Estudos de caso**, escolha uma marca para abrir o histórico, as fontes e uma pergunta de análise. Ao trocar de empresa, o formulário volta às hipóteses iniciais do caso escolhido.

| Caso | Dívida histórica de referência | Exercício |
| --- | ---: | --- |
| Casas Bahia | R$ 17,3 bilhões | Comparar o primeiro ano com e sem carência |
| Habib’s e Ragazzo (Gennius) | R$ 265,2 milhões | Reduzir a geração mensal de caixa pela metade |
| Tok&Stok e Mobly (Toky) | R$ 1,12 bilhão | Alongar o prazo de 60 para 120 meses |
| Marabraz | R$ 140 milhões | Estimar o deságio necessário para preservar o caixa |
| [Americanas](https://www1.folha.uol.com.br/mercado/2023/01/lista-de-credores-da-americanas-tem-quase-8000-nomes-e-divida-de-r-412-bilhoes.shtml) | R$ 41,2 bilhões | Lista de 7.967 credores de janeiro de 2023 |
| [Oi](https://www1.folha.uol.com.br/mercado/2023/03/oi-pede-recuperacao-judicial-pela-2a-vez-e-declara-dividas-de-r-437-bi.shtml) | R$ 43,7 bilhões | Segundo pedido, em março de 2023 |
| [123milhas](https://economia.uol.com.br/noticias/estadao-conteudo/2023/08/29/123milhas-entra-com-pedido-de-recuperacao-judicial-apos-problemas-em-pacotes-de-viagem.amp.htm) | R$ 2,3 bilhões | Pedido de agosto de 2023 |
| [SouthRock](https://www1.folha.uol.com.br/amp/mercado/2023/11/veja-linha-do-tempo-da-crise-da-controladora-do-starbucks-no-brasil.shtml) | R$ 1,8 bilhão | Grupo que operava a Starbucks no Brasil em 2023 |
| [Light S.A.](https://economia.uol.com.br/noticias/reuters/2023/05/12/light-entra-com-pedido-de-recuperacao-judicial-com-dividas-de-r11-bi.htm) | R$ 11 bilhões | Obrigações informadas pela holding em maio de 2023 |

Os valores de 2023 são recortes históricos. As estimativas de 2026 se referem aos grupos ou empresas descritos nas fontes de cada caso. Os valores podem ter mudado desde a apresentação dos pedidos. As fotos são ilustrativas.

### Como ler a simulação

Informe valores em milhões de reais. Por exemplo, 140 representa R$ 140 milhões. O modelo agrega a dívida em um único contrato hipotético e não reproduz o plano de recuperação nem distingue classes de credores.

- O deságio reduz o principal antes da primeira parcela. A taxa mensal equivalente é `(1 + taxa_anual / 100) ** (1 / 12) - 1`.
- Durante a carência, a empresa paga apenas os juros mensais. A amortização constante ocorre nos meses restantes do prazo total.
- O caixa mensal soma a geração livre ao saldo anterior e desconta o pagamento. O maior déficit indica a necessidade máxima de recursos, sem custo de refinanciamento.
- A referência usa a mesma dívida, caixa e geração mensal, com 18% ao ano por 48 meses, sem carência ou deságio. Taxas, prazos e caixa são premissas didáticas.

**Exemplo com Casas Bahia.** Mantenha a taxa em 12% ao ano, o deságio em 20% e o prazo em 96 meses. Ao passar de zero para 12 meses de carência, os pagamentos no primeiro ano caem de R$ 3.215,61 milhões para R$ 1.575,90 milhões. Os juros totais sobem de R$ 6.369,26 milhões para R$ 7.157,21 milhões.

## Antes e depois

Os nove casos incluem fotos, legendas e links para as reportagens. As datas identificam os acontecimentos. A comparação pode mostrar unidades diferentes ou fotos de arquivo. Acesse diretamente [SouthRock](http://127.0.0.1:4173/casos.html#starbucks) e [Light](http://127.0.0.1:4173/casos.html#light).

A [Zamp assumiu a operação brasileira em 2024](https://www.infomoney.com.br/business/mubadala-vai-voltar-a-expandir-rede-da-starbucks-no-brasil-em-2025/). A dívida usada no exercício pertence ao grupo SouthRock, sem atribuição à Starbucks global ou à Zamp.

## Economia

![Seletor de empresas e estudo da Kodak](docs/economia.jpg)

Na [aba Economia](http://127.0.0.1:4173/economia.html), selecione uma das oito marcas. O endereço acompanha a escolha para que você possa compartilhar o caso. As fotos abrem em uma janela com navegação pelas setas e fechamento por Esc.

| Empresa | Decisão estudada |
| --- | --- |
| [Kodak](http://127.0.0.1:4173/economia.html#kodak) | Queda da receita recorrente com filmes e transição para o digital |
| [Blockbuster](http://127.0.0.1:4173/economia.html#blockbuster) | Concorrência, custos das lojas e dívida |
| [Nokia](http://127.0.0.1:4173/economia.html#nokia) | Sistemas operacionais, aplicativos e efeito de rede |
| [Ford](http://127.0.0.1:4173/economia.html#ford) | Fim da fabricação local e manutenção das vendas |
| [Walmart](http://127.0.0.1:4173/economia.html#walmart) | Venda de controle à Advent e mudança para BIG |
| [Forever 21](http://127.0.0.1:4173/economia.html#forever) | Fechamento das lojas e pressão sobre margens |
| [HSBC](http://127.0.0.1:4173/economia.html#hsbc) | Venda do varejo ao Bradesco |
| [Wendy’s](http://127.0.0.1:4173/economia.html#wendys) | Fim das lojas brasileiras e exercício de ponto de equilíbrio |

As análises de Kodak, Blockbuster, Nokia, Ford, Walmart e Forever 21 incluem perguntas com respostas comentadas. Os exemplos numéricos são didáticos e as fontes aparecem em cada artigo.

## Simulador de empréstimos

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

Abra o [simulador local](http://127.0.0.1:4173) ou os [estudos de caso](http://127.0.0.1:4173/casos.html).

| Comando | Resultado |
| --- | --- |
| `npm start` | Gera os arquivos estáticos e inicia o servidor local. |
| `npm run build` | Gera os arquivos prontos para hospedagem em `dist/`. |
| `npm test` | Verifica as cinco modalidades, datas, quitação, carência, deságio e projeção de caixa. |

## Estrutura do projeto

| Arquivo | Responsabilidade |
| --- | --- |
| `src/loan.ts` | Cálculos, validação e calendário de pagamentos. |
| `src/app.ts` | Formulário, resumo, gráfico, filtro e exportação. |
| `index.html` | Página do simulador de empréstimos. |
| `casos.html` e `src/casos.ts` | Empresas, fontes, projeções e fluxo de caixa. |
| `economia.html` e `src/economia.ts` | Estudos econômicos e ponto de equilíbrio. |
| `test/casos.test.mjs` | Testes do modelo de reestruturação. |
| `assets/` e `docs/` | Imagens da aplicação e capturas para a documentação. |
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


## Imagens e marcas

Fotografias do Unsplash de [arquitetura comercial](https://images.unsplash.com/photo-1486406146926-c627a92ad1ab) e [varejo](https://images.unsplash.com/photo-1441986300917-64674bd600d8).

As marcas pertencem aos respectivos titulares e identificam os casos estudados. Arquivos de [Casas Bahia](https://commons.wikimedia.org/wiki/File:Casas_Bahia_logo_2020.svg), [Habib’s](https://pt.wikipedia.org/wiki/Ficheiro:Logotipo_do_Habib%27s_%282021%29.svg), [Tok&Stok](https://www.tokstok.com.br/tokstok.svg), [Mobly](https://new-static.mobly.com.br/_next/static/media/logo-mobly.1d19fc99.svg) e [Marabraz](https://seeklogo.com/vector-logo/85311/lojas-marabraz). O ícone do [Ragazzo](https://www1.deliveryragazzo.com.br/) foi obtido pelo serviço de favicons do Google.


Logos de [Americanas](https://commons.wikimedia.org/wiki/File:Lojas_Americanas_(2021).svg), [Oi](https://commons.wikimedia.org/wiki/File:Logotipo_da_Oi_(2022).svg), [123milhas](https://123milhas.com/), [HSBC](https://commons.wikimedia.org/wiki/File:HSBC_logo_(2018).svg) e [Wendy’s](https://pt.wikipedia.org/wiki/Ficheiro:Wendy%27s_logo.svg.png).

Logos adicionais de [Starbucks](https://pt.wikipedia.org/wiki/Ficheiro:Starbucks_Corporation_Logo_2011.svg.png) e [Light](https://commons.wikimedia.org/wiki/File:Light_Servi%C3%A7os_Eletricidade.svg). Foto de [restaurante](https://images.unsplash.com/photo-1517248135467-4c7edcad34c4) na abertura da seção Economia. Cada legenda identifica a publicação de origem. Os direitos das imagens pertencem aos respectivos titulares.

Marcas na seção Economia · [Ford](https://commons.wikimedia.org/wiki/File:Ford_logo_flat.svg), [Walmart](https://commons.wikimedia.org/wiki/File:Walmart_logo_(2025).svg) e [Forever 21](https://commons.wikimedia.org/wiki/File:Forever_21_logo.svg).

Logos dos estudos globais · [Kodak](https://commons.wikimedia.org/wiki/File:Eastman_Kodak_Company_logo_%282016%29.svg), [Blockbuster](https://commons.wikimedia.org/wiki/File:Blockbuster_logo.svg) e [Nokia](https://commons.wikimedia.org/wiki/File:Nokia_2023.svg). As fotos desses casos foram otimizadas para WebP. As legendas identificam os autores, os arquivos de origem e as licenças Creative Commons quando aplicáveis. A imagem da impressora pertence à Kodak.
