import { CircleCheckBig, SquarePenIcon, Trash2Icon } from "lucide-react";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import {
  createTodo,
  deleteAllTodos,
  deleteTodo,
  getTodos,
  updateTodo,
} from "../services/todo.service";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [todo, setTodo] = useState("");
  const [updateAction, setUpdateAction] = useState({
    id: null,
    status: false,
  });

  function handleChange(e) {
    setTodo(e.target.value);
  }

  function addTodo(e) {
    // prevent the browser from refreshing
    e.preventDefault();
    if (todo !== "") {
      // create the todo using the api service
      createTodo(todo)
        .then((res) => res.json())
        .then(() => {
          // empty the todo input
          setTodo("");
          // refresh the todos
          fetchAllTodos();
        })
        .catch((err) => {
          console.error(err);
        });
    }
  }

  async function updateTodoAction(e) {
    e.preventDefault();
    try {
      const payload = { name: todo };

      const res = await updateTodo(updateAction.id, payload);
      const data = await res.json();

      if (data.success) {
        // empty the todo input
        setTodo("");
        setUpdateAction({ id: null, status: false });
        // refresh the todos
        fetchAllTodos();
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function completeTodo(todoId) {
    try {
      const payload = {
        completed: true,
      };

      const res = await updateTodo(todoId, payload);
      const data = await res.json();
      if (data.success) {
        // refresh the todos
        fetchAllTodos();
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function handleResetTodo() {
    try {
      const confirm = window.confirm(
        "Are you sure you want to delete all todos?"
      );
      if (confirm === true) {
        const res = await deleteAllTodos();
        const data = await res.json();
        if (data.success) {
          // refresh the todos
          fetchAllTodos();
        }
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function removeTodo(todoId) {
    try {
      const confirm = window.confirm(
        "Are you sure you want to delete this todo?"
      );
      if (confirm === true) {
        const res = await deleteTodo(todoId);
        const data = await res.json();

        if (data.success) {
          // refresh the todos
          fetchAllTodos();
        }
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function handleUpdateTodo(todo) {
    setTodo(todo.name);

    setUpdateAction({
      id: todo._id,
      status: true,
    });
  }

  async function fetchAllTodos() {
    try {
      const res = await getTodos();
      const jsonRes = await res.json();

      // update the todos state with the data
      setTodos(jsonRes.data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchAllTodos();
  }, []);

  return (
    <>
      <Navbar />

      <div>
        <br />
        <br />

        <h1>HOME PAGE</h1>

        <div id="todo_wrapper">
          <div>
            <form onSubmit={updateAction.status ? updateTodoAction : addTodo}>
              <label htmlFor="todo">
                <span style={{ display: "block" }}>
                  {updateAction.status === true ? "UPDATE" : "ADD"} TODO
                </span>
                {/* <br /> */}
                <input
                  value={todo}
                  onChange={handleChange}
                  type="text"
                  id="todo"
                />
                <button type="submit">
                  {updateAction.status === true ? "UPDATE" : "ADD"}
                </button>

                {updateAction.status === true && (
                  <button
                    type="reset"
                    onClick={() => {
                      setTodo("");
                      setUpdateAction({ id: null, status: false });
                    }}
                  >
                    CANCEL
                  </button>
                )}
              </label>
            </form>

            <br />

            <div className="todos">
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h2> TODO LIST</h2>
                <button className="resetTodos" onClick={handleResetTodo}>
                  Clear Todos
                </button>
              </div>

              <div>
                <p
                  style={{
                    textAlign: "center",
                    fontSize: "20px",
                    color: "gray",
                  }}
                >
                  {todos.length === 0 && "No Todos at the moment"}
                </p>
                {todos.map((todo, index) => {
                  return (
                    <p className="todo" key={index}>
                      <span className="index">{index + 1}.</span>{" "}
                      <span
                        style={{
                          textDecoration: todo.completed
                            ? "line-through"
                            : "none",
                        }}
                      >
                        {todo?.name}
                      </span>
                      {todo.completed === false && (
                        <button
                          style={{ border: "none" }}
                          onClick={() => completeTodo(todo._id)}
                          className="completeTodo"
                        >
                          <CircleCheckBig size={18} />
                        </button>
                      )}
                      <button
                        style={{ border: "none" }}
                        onClick={() => removeTodo(todo._id)}
                        className="deleteTodo"
                      >
                        <Trash2Icon size={18} />
                      </button>
                      <button
                        style={{ border: "none" }}
                        onClick={() => handleUpdateTodo(todo)}
                        className="editTodo"
                      >
                        <SquarePenIcon size={18} />
                      </button>
                    </p>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
