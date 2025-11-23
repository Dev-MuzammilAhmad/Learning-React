import axios from "axios";
import { useState } from "react";

function App() {

  const [list, setList] = useState([]);

  //Fetch API using Async await
  async function getData1() {
    let response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    console.log(await response.json());
  }

  // Fetch API using promises
  function getData2(){
    let response = fetch("https://jsonplaceholder.typicode.com/todos/2")
    .then(response=>response.json())
    .then(json=>console.log(json));

  }

  //Axios API
  async function getData3() {
    let response =await axios.get("https://picsum.photos/v2/list");
    console.log(response.data)

    setList(response.data);
  }

  return (
    <>
      <button onClick={getData1}>Get Data1</button>
      <button onClick={getData2}>Get Data2</button>
      <button onClick={getData3}>Get Data3 in Screen</button>
      {
        list.map((elem,idx)=>(
          <h1>Hello, {elem.author},{idx}</h1>
        ))
      }
    </>
  );
}

export default App;
