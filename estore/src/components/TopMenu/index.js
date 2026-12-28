import React, { useEffect } from "react";
import "./_topmenu.scss"
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getTopMenu } from "../../redux/actions/topMenu"
import * as actionTypes from "../../redux/actions/product/types";

const menuImageMap = {
    Accesories: ["shop-2.jpg", "shop-7.jpg", "shop-8.jpg"],
    Kids: ["shop-10.jpg"]
};

const TopMenu = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const menuItems = useSelector((state) => state.topMenu);
    const products = useSelector((state) => state.product.products);

    useEffect(() => {
        dispatch(getTopMenu());
    }, [dispatch]);

    const onMenuClick = (event, item) => {
        event.preventDefault();
        navigate("/");

        if (item === "Home") {
            dispatch({
                type: actionTypes.FILTER_PRODUCT,
                data: products
            });
            return;
        }

        const selectedImages = menuImageMap[item] || [];
        const filteredProducts = products.filter((product) =>
            selectedImages.some((image) => product.imageSrc && product.imageSrc.endsWith(image))
        );
        dispatch({
            type: actionTypes.FILTER_PRODUCT,
            data: filteredProducts
        });
    };

    return (
        <>
            <header>
                <div className="menuHeader">
                    <div className="row">
                        <div className="col-xl-12 col-lg-12">
                            <nav className="menu">
                                <ul>
                                    {menuItems.map((item) => (
                                        <li key={item}>
                                            <a href="/" onClick={(event) => onMenuClick(event, item)}>{item}</a>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}

export default TopMenu;