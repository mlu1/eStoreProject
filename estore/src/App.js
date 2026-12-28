import './App.css';
import Header from './components/Header';
import MainContainer from './components/MainContainer';
import LandingPage from './components';
import ProductDetails from './components/Product/productDetails';
import Cart from './components/Cart';
import Orders from './components/Orders';
import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
      <Header />
      <section style={{marginTop:10}}>
        <Routes>
          <Route path="/" element={<LandingPage/>}></Route>
          <Route path="/productdetails" element={<ProductDetails/>}></Route>
          <Route path="/cart" element={<Cart/>}></Route>
          <Route path="/orders" element={<Orders/>}></Route>
        </Routes>
      </section>
    </>
  );
}
export default App;