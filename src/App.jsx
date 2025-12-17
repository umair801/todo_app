import "./App.css";
import { useState, useEffect } from "react";
import { databases } from "./AppwriteConfig";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    getTodos();
  }, []);

  const getTodos = async () => {
    try {
      const response = await databases.listDocuments("69422eec003a29767057", "todo");
      setTodos(response.documents);
    } catch (error) {
      console.table(response.data.rows);
    }
  };

  const addTodo = async () => {
    if (newTodo.trim()) {
      try {
        await databases.createDocument(
          "69422eec003a29767057",
          "todo",
          "unique()",
          {
            body: newTodo,
            completed: false,
          }
        );
        setNewTodo("");
        getTodos();
      } catch (error) {
        console.log(error);
      }
    }
  };

  const toggleTodo = async (id) => {
    try {
      const todo = todos.find((t) => t.$id === id);
      await databases.updateDocument("69422eec003a29767057", "todo", id, {
        completed: !todo.completed,
      });
      getTodos();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await databases.deleteDocument("69422eec003a29767057", "todo", id);
      getTodos();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="app-container">
      <main className="todo-main">
        <section className="todo-section">
          <h2 className="section-title">All Tasks</h2>

          {/* Add new todo */}
          <div className="add-todo">
            <input
              type="text"
              placeholder="Add a new task..."
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTodo()}
              className="todo-input"
            />
            <button onClick={addTodo} className="add-button">
              Add
            </button>
          </div>

          {/* Todo list */}
          <div className="todo-list">
            {todos.map((todo) => (
              <div
                key={todo.$id}
                className={`todo-card ${todo.completed ? "completed" : ""}`}
              >
                <div className="todo-checkbox">
                  {todo.completed ? (
                    <div
                      className="checkbox-checked"
                      onClick={() => toggleTodo(todo.$id)}
                    >
                      ✓
                    </div>
                  ) : (
                    <div
                      className="checkbox-unchecked"
                      onClick={() => toggleTodo(todo.$id)}
                    ></div>
                  )}
                </div>
                <div className="todo-content">
                  <h3 className="todo-title">{todo.body}</h3>
                </div>
                <button
                  onClick={() => deleteTodo(todo.$id)}
                  className="delete-button"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="todo-stats">
            <span>
              {todos.filter((t) => !t.completed).length} tasks remaining
            </span>
            <span>{todos.filter((t) => t.completed).length} completed</span>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
