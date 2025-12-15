import React,{useState,useEffect} from 'react';
import './product_details.scss'
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from "react-redux";
import * as actions from "../../redux/actions";


const ProductDetails = (props) => {

    const { cart } = useSelector(obj => obj);
    const [qty,setQty] = useState(1);
    const location = useLocation();
    const item = location.state?.item;
    const dispatch = useDispatch();


    const updateCart = (product) => {
        //console.log(product,qty);
        let tmpProduct = { ...product, quantity: parseInt(qty) }
        dispatch(actions.addCartItems(tmpProduct))
    }

    useEffect(() => {
        console.log(cart);

    }, [cart])


    return(
    
        <div className="container">
            <div className="component_product_details">
                <div className="col-lg-6">
                    <img src={item.imageSrc} />
                </div>
                <div className="col-lg-6">
                    <div className="product_details_text">
                        <h3>{item.name}</h3>
                        <div className="rating">
                            <i className="fa fa-star" />
                            <i className="fa fa-star" />
                            <i className="fa fa-star" />
                            <i className="fa fa-star" />
                            <i className="fa fa-star" />
                        </div>
                        <div className="product_details_price">
                            {`$ ${parseFloat(item.price).toFixed(2)}`}
                        </div>
                        <p>
                            Description goes here
                        </p>
                        <div className='control-area'>
                            <input type="text" value ={qty} onChange={(e)=>setQty(parseInt(e.target.value))}/>
                            <button className='btn btn-danger' onClick={() =>updateCart(item)} >Add to Cart</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    
    )
}
export default ProductDetails;