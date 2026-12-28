import React,{useState,useEffect} from 'react';
import './product_details.scss'
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from "react-redux";
import * as actions from "../../redux/actions";


const ProductDetails = (props) => {

    const { cart } = useSelector(obj => obj);
    const [qty,setQty] = useState(1);
    const [showLoginPopup, setShowLoginPopup] = useState(false);
    const location = useLocation();
    const item = location.state?.item;
    const dispatch = useDispatch();


    const updateCart = async (product) => {
        let tmpProduct = { ...product, quantity: parseInt(qty) }
        const wasAdded = await dispatch(actions.addCartItems(tmpProduct))
        if (!wasAdded) {
            setShowLoginPopup(true);
        }
    }

    useEffect(() => {
        console.log(cart);

    }, [cart])


    return(
    
        <div className="container">
            {showLoginPopup && (
                <div className="product-popup-backdrop" onClick={() => setShowLoginPopup(false)}>
                    <div className="product-popup" onClick={(event) => event.stopPropagation()}>
                        <h5>Sign in required</h5>
                        <p>Please sign in before adding items to cart.</p>
                        <button className="btn btn-success btn-sm" onClick={() => setShowLoginPopup(false)}>OK</button>
                    </div>
                </div>
            )}
            <div className="component_product_details">
                <div className="col-lg-6">
                    <img src={item.imageSrc} alt={item.name} />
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