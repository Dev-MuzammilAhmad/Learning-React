import { useState } from "react"


function App() {
const [username, setUsername] = useState("");
function submitHandler(e){
  e.preventDefault();
  console.log("Form Submitted by ",username)
  setUsername("");
}
function inputHandler(e){
  setUsername(e.target.value);
}
  return (
    <>
    <form onSubmit={(e)=>{submitHandler(e);}}>
      <input onChange={inputHandler} type="text" placeholder="Enter Your Name"  value={username}/>
      <button>Submit</button>
    </form>
    </>
  )
}

export default App
