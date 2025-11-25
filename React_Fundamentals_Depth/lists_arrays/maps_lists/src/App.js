import React, { useState } from 'react';
import ListItem from './components/ListItem';
import DemoComponent from './components/DemoComponent';
import './App.css';

function App() {
  const temp = [
     {id:1, pname:"Apple",price:150},
     {id:2, pname:"Banana",price:50},
     {id:3, pname:"Grapes",price:120},
     {id:4, pname:"Mango",price:200}
    ];

  const courses  = {pCode:1001,pName:"Java"}
  const [firstNm, setFirstNm] = useState("");
  const [lastNm, setLastNm] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [Data, setData] = useState("");

  const [products, setProducts] = useState(temp);
  const [h, setH] = useState("Default string");
  
  let productList = (
    products.map((product, i) => (
        <ListItem key={i.toString()} product={product} />
      ))
  )

  const getInputData=(e)=>{
    setH(e.target.value);
    console.log("Input Data:- ",h);
  }

  const getData=(e)=>{
    console.log(e);
  }

  const firstNameChangeHandler=(e)=>{ 
    setFirstNm(e.target.value);
  }

  const lastNameChangeHandler=(e)=>{ 
    setLastNm(e.target.value);
  }
  const emailChangeHandler=(e)=>{ 
    setEmail(e.target.value);
  }
  const mobileChangeHandler=(e)=>{ 
    setMobile(e.target.value);
  }

  const formData=(e)=>{
    e.preventDefault();
    let allData = `First Name: ${firstNm} \n Last Name: ${lastNm} \n Email: ${email} \n Mobile: ${mobile}`;
    setData(allData);
  }

  return (
    <div className="App">
      {productList}
      <DemoComponent value={courses.pCode}/>
      <h1>Check Event handling</h1>
      <div className="events_container">
        <button onClick={(e)=>getData("Button Clicked")}>Get Data</button>
        <input type="text" onChange={getInputData}/>
        <h3>{h}</h3>

        <div className='form_container'>
          <h1>Form Study</h1>
          <form onSubmit ={formData}> 
            <input type="text"
             placeholder='First Name' 
             onChange={firstNameChangeHandler}/> 
            <input type="text" placeholder='Last Name' onChange={lastNameChangeHandler}/>
            <br/>
            <input type="text" placeholder='Email' onChange={emailChangeHandler} />
            <br/>
            <input type="text" placeholder='Mobile' onChange={mobileChangeHandler} />
            <br/>
            <button type="submit" value="Submit">Submit</button>
        </form>
        </div>
        {Data}
      </div>
    </div>
  );
}
export default App;