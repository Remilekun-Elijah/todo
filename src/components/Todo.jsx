import { useEffect, useState } from "react";

export default function Todo() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updateLoading, setUpdateLoading] = useState(false);


  function fetchTodos() {
    setLoading(true);
    const res = fetch("https://jsonplaceholder.typicode.com/todos");

    const data = res.then((response) => response.json());

    data
      .then((todos) => {
        setLoading(false);
        setTodos(todos);
      })
      .catch((error) => {
        setLoading(false);
        console.error(error);
      });
  }

  function updateTodoStatus(postId) {
    setUpdateLoading(true);
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`, {
      method: "PATCH",
      body: JSON.stringify({
        completed: true,
      }),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    })
      .then((response) => response.json())
      .then(() => {
        setUpdateLoading(false);
        fetchTodos();
      })
      .catch((err) => {
        setUpdateLoading(false);
        console.error(err);
      });
  }

  useEffect(function () {
    fetchTodos();
  }, []);

  useEffect(
    function () {
      console.log(todos);
    },
    [todos]
  );

  return loading ? (
    <div style={{ textAlign: "center" }}>Loading...</div>
  ) : (
    todos?.map((todo, index) => {
      return (
        <div
          key={index}
          style={{
            margin: "10px 10px",
            padding: "5px 10px",
          }}
        >
          <p
            style={{
              // border: "2px solid tomato",
              padding: "3px 1px",
              borderRadius: "100%",
              background: "#111",
              color: "white",
              width: "25px",
              textAlign: "center",
            }}
          >
            {todo?.id}.
          </p>
          <h5>{todo?.title}</h5>
          <p>{todo?.body}</p>
          <div style={{ display: "flex", gap: "20px" }}>
            <small style={{ color: todo?.completed ? "green" : "red" }}>
              {todo?.completed ? "Completed" : "Incomplete"}
            </small>

            {todo?.completed === false && (
              <button
                onClick={() => updateTodoStatus(todo?.id)}
                disabled={updateLoading}
                style={{
                  fontSize: "12px",
                  border: "none",
                  padding: "3px 5px",
                  borderRadius: "50px",
                  background: "#111",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                {updateLoading && todo?.id === index + 1
                  ? "Updating..."
                  : "Done?"}
              </button>
            )}
          </div>
        </div>
      );
    })
  );
}
