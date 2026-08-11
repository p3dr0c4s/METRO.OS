# METRO.OS

### Central de Operações Metroviárias

METRO.OS é uma interface web fictícia desenvolvida para simular o sistema de monitoramento e gerenciamento de uma rede metroviária.

O projeto combina uma interface inspirada em sistemas reais de controle operacional com funcionalidades interativas desenvolvidas utilizando apenas tecnologias front-end.

---

## Sobre o projeto

O METRO.OS foi criado como um projeto de estudo e portfólio com o objetivo de explorar a criação de dashboards, sistemas administrativos e interfaces de monitoramento utilizando tecnologias web fundamentais.

A aplicação representa uma central de operações responsável por acompanhar o estado das linhas, estações, trens e ocorrências de uma rede metroviária fictícia.

O projeto não possui relação com nenhum sistema metroviário real.

---

## Funcionalidades

### Dashboard

O painel principal apresenta uma visão geral da operação do sistema, incluindo:

* Quantidade de linhas ativas
* Número de estações
* Trens em operação
* Alertas ativos
* Status geral do sistema
* Relógio em tempo real

### Linhas

O sistema apresenta diferentes linhas da rede metroviária e seus respectivos estados operacionais.

Cada linha possui informações como:

* Identificação
* Rota
* Status operacional
* Quantidade de trens
* Número estimado de passageiros

Também é possível utilizar o filtro de linhas para visualizar informações específicas.

### Mapa operacional

O projeto possui um mapa visual simplificado da rede metroviária.

As estações podem ser selecionadas individualmente para consultar informações operacionais.

### Estações

Ao selecionar uma estação, são exibidos dados como:

* Lotação estimada
* Tempo para o próximo trem
* Linhas disponíveis
* Número de ocorrências
* Status operacional

### Trens

O sistema apresenta os trens atualmente em operação, incluindo:

* Identificação do trem
* Linha
* Rota
* Velocidade
* Simulação de movimentação

### Alertas

A central possui um painel de ocorrências que apresenta informações sobre problemas e eventos operacionais.

Os alertas possuem diferentes níveis de prioridade e status.

---

## Tecnologias

O METRO.OS foi desenvolvido utilizando:

* HTML5
* CSS3
* JavaScript
* Google Fonts

O projeto não utiliza frameworks ou bibliotecas JavaScript para sua funcionalidade principal.

A intenção é manter a aplicação simples e demonstrar o funcionamento das tecnologias fundamentais da web.

---

## Estrutura do projeto

```text
METRO.OS/
│
├── index.html
├── style.css
├── script.js
│
├── README.md
│
└── docs/
    └── ROADMAP.md
```

### index.html

Contém a estrutura principal da aplicação, incluindo o dashboard, mapa, estações, linhas, trens e alertas.

### style.css

Responsável pela identidade visual, layout, responsividade, componentes da interface e animações.

### script.js

Responsável pela lógica da aplicação e pelas interações com a interface, incluindo:

* Relógio
* Atualização de dados
* Seleção de estações
* Filtros
* Informações operacionais
* Simulação de movimentação dos trens

### docs/ROADMAP.md

Contém o planejamento de desenvolvimento e as funcionalidades previstas para versões futuras.

---

## Como executar

O projeto não possui dependências ou processo de instalação.

Para executar localmente:

```bash
git clone https://github.com/SEU-USUARIO/METRO.OS.git
```

Entre na pasta:

```bash
cd METRO.OS
```

Depois abra o arquivo:

```text
index.html
```

em qualquer navegador moderno.

Também é possível executar o projeto utilizando uma extensão de servidor local, como o Live Server no Visual Studio Code.

---

## Objetivos de aprendizado

O projeto foi desenvolvido com foco no aprendizado e prática de:

* Estruturação de páginas com HTML
* Desenvolvimento de interfaces com CSS
* Layouts responsivos
* Manipulação do DOM
* Eventos em JavaScript
* Organização de código
* Criação de dashboards
* Interfaces de sistemas administrativos
* Interações dinâmicas
* Versionamento utilizando Git
* Publicação utilizando GitHub Pages

---

## Roadmap

O desenvolvimento do METRO.OS é dividido em diferentes etapas.

### Versão 1.0

* [x] Dashboard operacional
* [x] Indicadores gerais
* [x] Sistema de linhas
* [x] Status das linhas
* [x] Painel de trens
* [x] Sistema de alertas
* [x] Mapa operacional
* [x] Estações interativas
* [x] Relógio em tempo real
* [x] Interface responsiva
* [x] Filtro de linhas
---

## Design

A interface do METRO.OS foi desenvolvida com inspiração em centrais de controle, sistemas administrativos e dashboards operacionais.

O projeto utiliza uma abordagem visual baseada em:

* Tema escuro
* Hierarquia visual
* Cards informativos
* Indicadores de status
* Tipografia simples
* Layout responsivo
* Microinterações

O objetivo é criar uma interface que pareça funcional e profissional sem deixar de ser um projeto acessível para estudo.

---

## Status

**Versão atual: 1.0.0**

**Status: Em desenvolvimento**

O projeto continua aberto para novas funcionalidades, melhorias visuais e experimentações.

---

## Observações

O METRO.OS é uma aplicação fictícia desenvolvida exclusivamente para fins educacionais e de portfólio.

Todos os nomes, números, linhas, estações, trens, ocorrências e informações apresentadas pela aplicação são fictícios.

---

## Autor

Desenvolvido por Luitgards Dev.

---

## Licença

Este projeto está disponível para fins educacionais e de portfólio.
