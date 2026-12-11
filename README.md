# Análise de Rede Wi-Fi

## Sobre o Projeto

Este projeto consiste em um sistema de análise de rede Wi-Fi desenvolvido para registrar e acompanhar a qualidade da conexão em diferentes ambientes. A aplicação permite realizar medições de intensidade do sinal, velocidade e interferência nas frequências de 2.4 GHz e 5 GHz, facilitando a comparação das condições da rede em cada cômodo.

## Funcionalidades

- **Gerenciamento de Cômodos:** cadastro, edição e exclusão dos ambientes analisados.
- **Registro de Medições:** armazenamento dos valores de sinal (dBm), velocidade (Mbps) e interferência.
- **Análise por Frequência:** comparação dos resultados das redes de 2.4 GHz e 5 GHz.
- **Visualização Gráfica:** geração de gráficos para facilitar a interpretação dos dados.
- **Armazenamento Local:** utilização do LocalStorage do navegador para salvar cômodos e medições.

## Tecnologias Utilizadas

- **HTML:** estrutura da aplicação.
- **CSS:** estilização e organização visual.
- **JavaScript:** lógica, gerenciamento de dados e funcionalidades.
- **Chart.js:** criação e exibição de gráficos.
- **LocalStorage:** armazenamento dos dados no navegador.

## Como Executar

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto.
3. Execute o arquivo `index.html` em um navegador.
4. Comece cadastrando ou selecionando um cômodo para registrar as medições.

## Observação

Os dados são armazenados localmente no navegador por meio do LocalStorage. Portanto, as medições ficam disponíveis no mesmo navegador e dispositivo em que foram registradas.
