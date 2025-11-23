function App() {
  const formHandling = (e) => {
    e.preventDefault();
    console.log("Form Submitted...");
  };
  return (
    <>
      <form
        onSubmit={(e) => {
          formHandling(e);
        }}
      >
        <input type="text" placeholder="Enter Your Name" required />
        <button>Submit</button>
      </form>
    </>
  );
}

export default App;
