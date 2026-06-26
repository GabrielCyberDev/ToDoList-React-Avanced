# 📋 Todo React Avançado

Aplicação desenvolvida em **React** com o objetivo de praticar conceitos intermediários e avançados da biblioteca, utilizando uma lista de tarefas (To-do List) como projeto de estudo.

Após a implementação inicial, o projeto passou por uma **refatoração para Styled Components**, substituindo o CSS tradicional por CSS-in-JS e mantendo a lógica da aplicação separada da camada de apresentação.

---

## 🚀 Funcionalidades

* Adicionar novas tarefas.
* Marcar tarefas como concluídas.
* Remover tarefas.
* Filtrar tarefas:

  * Todas
  * Pendentes
  * Concluídas
* Persistência dos dados utilizando Local Storage.

---

## 🛠️ Tecnologias Utilizadas

* React
* Vite
* JavaScript (ES6+)
* Styled Components
* Context API
* Hooks
* Hooks Customizados

---

## 📚 Conceitos Praticados

### Componentização

Separação da aplicação em componentes reutilizáveis para facilitar a manutenção e organização do código.

### Hooks

Utilização dos principais Hooks do React:

* useState
* useEffect
* useContext
* useReducer
* useMemo
* useCallback

### Hooks Customizados

Criação de Hooks para reutilização de lógica:

* useInput
* useLocalStorage

### Context API

Gerenciamento global do estado da aplicação, evitando o repasse de propriedades (Prop Drilling).

### Memoization

Otimização de renderizações utilizando:

* React.memo
* useMemo
* useCallback

### Styled Components

Refatoração completa da interface utilizando CSS-in-JS, permitindo:

* Componentes estilizados.
* Organização do CSS junto ao componente.
* Estilos dinâmicos através de props.
* Maior reutilização dos componentes.

---

## 📂 Estrutura do Projeto

```text
src
│
├── components
│   ├── TodoForm.jsx
│   ├── TodoFilters.jsx
│   ├── TodoItem.jsx
│   ├── TodoList.jsx
│   └── StatsBar.jsx
│
├── context
│   └── TodoContext.jsx
│
├── hooks
│   ├── useInput.js
│   └── useLocalStorage.js
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## ▶️ Como executar o projeto

Clone o repositório:

```bash
git clone <URL_DO_REPOSITORIO>
```

Acesse a pasta:

```bash
cd todo-react-cssinjs
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

---

## 🎯 Objetivo do Projeto

Este projeto foi desenvolvido como prática para consolidar conhecimentos intermediários de React, aplicando conceitos de gerenciamento de estado, reutilização de lógica, otimização de renderização e estilização moderna utilizando Styled Components.

O foco principal foi compreender como manter a lógica da aplicação desacoplada da camada de apresentação, seguindo uma organização próxima à utilizada em projetos profissionais.

---

## 👨‍💻 Autor

Desenvolvido por **Gabriel Costa** como projeto de estudo em React.
