import React,{useState} from 'react'
import Products from './components/Products'
import './App.css';

function App() {
  const [isAdmin,setIsAdmin] = useState(false)
  const inputChangeHandler=(e)=>{
    setIsAdmin(e.target.checked);
  }
  return (
    <div className="App">
      <input type="checkbox"
      onChange={inputChangeHandler}/> Is Admin
      <hr/>
      {isAdmin.toString()}
      <hr/>
      <Products isAdmin={isAdmin}/>
    </div>
  );
};

export default App;
