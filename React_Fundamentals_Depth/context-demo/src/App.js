
import React, { useState } from 'react';
import './App.css';
import Cart from './components/Cart';
import Total from './components/Total';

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
      <div className ='customDiv'>
        <h3>Purchase Component</h3>
        <hr/>
        <select onChange={handleProdChange} >
          <option value=''>--Select Product--</option>
          {products.map((product, index) => (
            <option key={index} value={product.price}>
              {product.pName} - ${product.price}
            </option>
          ))}
        </select>
        
      </div>
      <Cart cart={cart}></Cart>
      <Total total={total}></Total>
      
    </div>    
  );
}

export default App;
