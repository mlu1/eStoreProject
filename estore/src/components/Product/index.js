import React,{useEffect, useState} from "react";
import {useSelector,useDispatch} from "react-redux";
import * as actions from "../../redux/actions";
import {Link,NavLink} from "react-router-dom"
import productdetails from "./productDetails";

import './_product.scss'

/**const products = [
    require("../../assets/img/shop/shop-1.jpg"),
    require("../../assets/img/shop/shop-2.jpg"),
    require("../../assets/img/shop/shop-3.jpg"),
    require("../../assets/img/shop/shop-4.jpg"),
    require("../../assets/img/shop/shop-5.jpg"),
]*/

const Product = () => {
    const dispatch = useDispatch();
    const { product: { products,filteredProduct},cart} = useSelector((obj) => obj);
    const [showLoginPopup, setShowLoginPopup] = useState(false);

    useEffect(() => {
        dispatch(actions.getProducts());
    }, [])

    useEffect(() => {
        console.log("FROM", cart);
    }, [cart])

    const addCartItems = async (item) => {
        const wasAdded = await dispatch(actions.addCartItems(item));
        if (!wasAdded) {
            setShowLoginPopup(true);
        }
    }    

   return( <>
    {showLoginPopup && (
        <div className="product-popup-backdrop" onClick={() => setShowLoginPopup(false)}>
            <div className="product-popup" onClick={(event) => event.stopPropagation()}>
                <h5>Sign in required</h5>
                <p>Please sign in before adding items to cart.</p>
                <button className="btn btn-success btn-sm" onClick={() => setShowLoginPopup(false)}>OK</button>
            </div>
        </div>
    )}
    <div className="row">
        {filteredProduct.map((item, index) => (

            <div className="col-lg-4 col-md-6">
                <div className="product__item">
                    <div className="product__item__pic">
                        <img className="product__item__pic" src={item.imageSrc}/>
                        <ul className="product__hover">
                            <li>
                                <a href={item.imageSrc}>
                                    <span className="fa fa-arrows-alt" />
                                </a>
                            </li>
                            <li>
                                <a href="" onClick={(event) => { event.preventDefault(); addCartItems(item); }}>
                                    <span className="fa fa-shopping-cart"/>
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div className="product__item__text">
                        <h6>
                            <Link to="/productdetails" state={{ item }}>
                                {item.name}
                            </Link>       
                        </h6>
                        <div className="rating">
                            <i className="fa fa-star" />
                            <i className="fa fa-star" />
                            <i className="fa fa-star" />
                            <i className="fa fa-star" />
                            <i className="fa fa-star" />
                        </div>
                        <div className="product__price">${item.price}</div>
                    </div>
                </div>
            </div>
        ))}
    </div>
   </>)
}

export default Product;