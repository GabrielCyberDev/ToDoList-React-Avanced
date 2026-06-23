# 📋 todo-react-avancado

Aplicação de lista de tarefas desenvolvida com React e recursos avançados da biblioteca, como Context API, Hooks customizados, Memoization e persistência com `localStorage`.

---

## 🚀 Tecnologias utilizadas

- **React 18** — biblioteca principal de UI
- **Vite** — bundler e dev server
- `useState`, `useEffect`, `useReducer`, `useContext`, `useMemo`, `useCallback` — hooks nativos do React
- `React.memo` — memoization de componentes
- `localStorage` — persistência dos dados no navegador

---

## 📁 Estrutura de componentes

```
src/
├── App.jsx              ← componente raiz (monta o TodoProvider)
├── context/
│   └── TodoContext.jsx  ← Context + Reducer + Provider + useTodo()
├── hooks/
│   ├── useLocalStorage.js  ← hook customizado para persistência
│   └── useInput.js         ← hook customizado para controle de input
└── components/
    ├── TodoForm.jsx     ← formulário de adição (usa useInput)
    ├── TodoFilters.jsx  ← filtros de visualização (memo)
    ├── TodoItem.jsx     ← item individual da lista (memo)
    ├── TodoList.jsx     ← renderiza a lista filtrada (memo)
    └── StatsBar.jsx     ← barra de progresso e estatísticas (memo)
```

> **Nota:** o arquivo `TodoApp.jsx` disponibilizado aqui é uma versão single-file com tudo consolidado, ideal para importar diretamente como artefato. Para um projeto real, organize conforme a estrutura acima.

---

## ⚙️ Recursos implementados

### Hooks nativos
| Hook | Uso |
|---|---|
| `useState` | estado do filtro ativo e valor do input |
| `useReducer` | gerenciamento das tarefas (ADD / TOGGLE / REMOVE) |
| `useEffect` | sincroniza o estado com o `localStorage` |
| `useContext` | acessa o contexto global em qualquer componente |
| `useMemo` | recalcula a lista filtrada e as estatísticas apenas quando necessário |
| `useCallback` | estabiliza referências de funções (addTodo, toggleTodo, removeTodo) |

### Hooks customizados
- **`useLocalStorage(key, initialValue)`** — encapsula toda a lógica de leitura e escrita no `localStorage`, com tratamento de erros de serialização.
- **`useInput(initialValue)`** — encapsula o estado, o handler `onChange` e a função `reset` de um campo de texto.

### Context API
- `TodoContext` criado com `createContext`.
- `TodoProvider` fornece o estado global e as actions para toda a árvore de componentes.
- Hook `useTodo()` como interface de acesso ao contexto, com guard de uso fora do Provider.

### Memoization
- `TodoFilters`, `TodoItem`, `TodoList` e `StatsBar` envolvidos em `React.memo` para evitar re-renders desnecessários.
- `filteredTodos` e `stats` calculados com `useMemo` — só recalculam quando `todos` ou `filter` mudam.
- Funções de ação estabilizadas com `useCallback`.

---

## 🔧 Como rodar localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) >= 18
- npm ou yarn

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/todo-react-avancado.git
cd todo-react-avancado

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173) no navegador.

### Criar o projeto do zero (com Vite)

```bash
npm create vite@latest todo-react-avancado -- --template react
cd todo-react-avancado
npm install
```

Substitua o conteúdo de `src/App.jsx` pelo código do `TodoApp.jsx` e rode `npm run dev`.

---

## ✅ Funcionalidades

- [x] Adicionar nova tarefa
- [x] Marcar/desmarcar tarefa como concluída
- [x] Remover tarefa
- [x] Filtrar por: todas / pendentes / concluídas
- [x] Barra de progresso com percentual de conclusão
- [x] Persistência automática no `localStorage`
- [x] Layout responsivo (Mobile First)

---

## 💡 Dicas de debug

Para validar que a memoization está funcionando, adicione `console.log` no corpo de cada componente:

```jsx
const TodoItem = memo(function TodoItem({ todo }) {
  console.log("🔁 render TodoItem:", todo.id);
  // ...
});
```

Ao marcar uma tarefa, apenas o `TodoItem` afetado deve re-renderizar — os demais ficam silenciosos.

---

## 📄 Licença

MIT
