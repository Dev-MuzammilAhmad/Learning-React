function App() {
  const name = () => {
    console.log("Muzammil");
  };

  function showName(naam) {
    console.log(naam);
  }
  return (
    <>
      <h1>Hello World!</h1>
      <div>
        <button onClick={name}>PrintName</button>
      </div>
      <div>
        <input
          onChange={(elem) => {
            console.log(elem.target.value);
          }}
          type="text"
          placeholder="Enter Your Name"
        />
      </div>
      <div>
        <button
          onClick={() => {
            showName("Ahmad");
          }}
        >
          ShowName
        </button>
      </div>
      <div
        className="abc"
        onMouseEnter={() => {
          console.log("Mouse Entered..");
        }}
        onMouseLeave={() => {
          console.log("Mouse Left...");
        }}
      ></div>
    </>
  );
}

export default App;
