import { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [list, setList] = useState([]);

  function inputHandler(e) {
    setInput(e.target.value);
  }

  function submitHandler(e) {
    e.preventDefault();

    if (input.trim() === "") return;

    const copyList = [...list, input];
    setList(copyList);
    setInput("");
  }

  function deleteItem(index) {
    const newList = [...list];
    newList.splice(index, 1); 
    setList(newList);
  }

  return (
    <>
      <div className="container">
        <h1>To-Do App</h1>

        <form onSubmit={submitHandler}>
          <input
            onChange={inputHandler}
            type="text"
            placeholder="Enter Your To-Do's Here"
            value={input}
          />
          <button id="btn">Enter</button>
        </form>

        <div className="todoList">
          {list.map((item, index) => (
            <div key={index} className="todoItem">
              <p>{item}</p>
              <button id="deleteBtn" onClick={() => deleteItem(index)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
