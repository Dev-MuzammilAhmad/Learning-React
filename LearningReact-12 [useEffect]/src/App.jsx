import { useEffect, useState } from 'react'

function App() {
  const [count, setCount] = useState(0);
  const [multiple, setMultiple] = useState(0);

  // useEffect with no dependency array
  useEffect(()=>{
    console.log("UseEffect with no dependency Array...");
  });

  // useEffect with empty dependency array
  useEffect(()=>{
    console.log("UseEffect with Empty dependency Array...");
  },[]);

  // useEffect with dependency value
  useEffect(()=>{
    console.log("UseEffect with dependency value...")
  },[multiple]);
  return (
    <>
     <div>
      <h1>Count : {count}</h1>
      <h1>Multiple of 2 : {multiple}</h1>
      <button onClick={()=>{setCount(count+1)}}>Increase Count</button>
      <button onClick={()=>{setMultiple(multiple+2)}}>Get Multiple</button>
     </div>
    </>
  )
}

export default App
