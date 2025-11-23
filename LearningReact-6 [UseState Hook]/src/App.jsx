import { useState } from "react"

function App() {
  const [value, setValue] = useState(0);
  const [num, setNum] = useState(10);
  const [name, setName] = useState("Muzammil")
  function changeNum(){
    setNum(20);
  }
  return (
    <>
      <div>
        <h1>Value of Num : {num}</h1>
        <button onClick={changeNum}>ChangeNum</button>
      </div>
      <div>
        <h1>My Name is {name}</h1>
        <button onClick={()=>{setName("Ahmad")}}>ChangeName</button>
      </div>
      <div className="counter">
        <button onClick={()=>{setValue(value+1)}}>Increament</button>
        <h1>{value}</h1>
        <button onClick={()=>{setValue(value-1)}}>Decrement</button>
      </div>
    </>
  )
}

export default App
