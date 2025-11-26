
import React, { useState } from 'react';
import './App.css';

function App() {
  const products = [{pName:'Apple',price:20},
    {pName:'Banana',price:10},
    {pName:'Orange',price:15},
    {pName:'Mango',price:25}];


  const [cart,setProducts] = useState([]);
  const [total,setTotal] = useState(0);
   
  let handleProdChange=(e)=>{
    let pName = e.target.options[e.target.selectedIndex].text;
    let price = e.target.value;
    let tCart=[...cart];
    let obj = {pName,price};
    let tPrice = parseInt(price);
    tPrice = total + tPrice;
    tCart.push(obj);

    setProducts(tCart);
    setTotal(tPrice);

  }

  return (
    <div className="App">
      <div className='customDiv'>
        <h3>Purchase Component</h3>
        <hr/>
        <select onChange={handleProdChange} >
          <option value=''>--Select Product--</option>
          {products.map((product, index) => (
            <option key={index} value={product.pName}>
              {product.pName} - ${product.price}
            </option>
          ))}
        </select>
      </div>
      <div className="customDiv">
         <h3>Cart Component</h3>
         <hr/>
          <ul>
            {
              cart.map((product,index)=>{
                return(
                  <li key={index}>{product.pName} </li>
                )
              })
            }
          </ul>
      </div>
    </div>    
  );
}

export default App;
