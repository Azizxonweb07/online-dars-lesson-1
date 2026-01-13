import { useReducer, useState } from "react";

/* 1️⃣ Boshlang‘ich state */
const initialState = {
  todos: [],
};

/* 2️⃣ Reducer function */
function reducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            id: Date.now(),
            text: action.payload,
            done: false,
          },
        ],
      };

    case "TOGGLE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload ? { ...todo, done: !todo.done } : todo
        ),
      };

    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };

    case "CLEAR":
      return initialState;

    default:
      return state;
  }
}

/* 3️⃣ Component */
export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [text, setText] = useState("");

  function addTodo() {
    if (!text.trim()) return;

    dispatch({
      type: "ADD_TODO",
      payload: text,
    });

    setText("");
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>📝 Todo App (useReducer)</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Todo yoz..."
      />

      <button onClick={addTodo}>Add</button>

      <ul>
        {state.todos.map((todo) => (
          <li key={todo.id}>
            <span
              onClick={() =>
                dispatch({
                  type: "TOGGLE_TODO",
                  payload: todo.id,
                })
              }
              style={{
                textDecoration: todo.done ? "line-through" : "none",
                cursor: "pointer",
              }}
            >
              {todo.text}
            </span>

            <button
              onClick={() =>
                dispatch({
                  type: "DELETE_TODO",
                  payload: todo.id,
                })
              }
            >
              ❌
            </button>
          </li>
        ))}
      </ul>

      {state.todos.length > 0 && (
        <button onClick={() => dispatch({ type: "CLEAR" })}>Clear All</button>
      )}
    </div>
  );
}
