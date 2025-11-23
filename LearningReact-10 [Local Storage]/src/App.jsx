
function App() {

  localStorage.clear();

  localStorage.setItem('name','Muzammil');
  let name1 = localStorage.getItem('name');
  console.log(name1);


  localStorage.removeItem('loglevel');

  let userDetails = {
    name : "Muzammil",
    id : 15076,
    age : 20,
    address : "Peshawar"
  }

  localStorage.setItem('userDetails', JSON.stringify(userDetails));

  let details = JSON.parse(localStorage.getItem('userDetails'));
  console.log(details,typeof(details));
  return (
    <>
     
    </>
  )
}

export default App
