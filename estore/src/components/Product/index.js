import React,{useEffect} from "react";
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

    useEffect(() => {
        dispatch(actions.getProducts());
    }, [])

    useEffect(() => {
        console.log("FROM", cart);
    }, [cart])

    const addCartItems = (item) => {
        console.log(item);
        dispatch(actions.addCartItems(item));
    }    

   return( <div className="row">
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
                                <a href={null} onClick={() => addCartItems(item)}>
                                    <span className="fa fa-shopping-cart"/>
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div className="product__item__text">
                        <h6>
                             <Link to={{
                                    pathname: "/productdetails",
                                    state: item
                                }}>{item.name}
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
    </div>)
}

export default Product;