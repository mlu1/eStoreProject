import React, { useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import * as actions from "../../redux/actions";
import { getAuthToken } from "../../utils/authSession";
import "./_cart.scss";

const Cart = () => {
    const dispatch = useDispatch();
    const { cart } = useSelector((state) => state);
    const [purchaseMessage, setPurchaseMessage] = useState("");

    const [isPurchasing, setIsPurchasing] = useState(false);

    const simulatePurchase = async () => {
        if (cart.item.length === 0) {
            setPurchaseMessage("Your cart is empty.");
            return;
        }

        const token = getAuthToken();
        if (!token) {
            setPurchaseMessage("Please sign in before checkout.");
            return;
        }

        setIsPurchasing(true);
        setPurchaseMessage("");
        try {
            const response = await axios.post(
                "https://estore-api-production.up.railway.app/orders/api/checkout",
                { items: cart.item },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response?.data?.isError) {
                setPurchaseMessage(response.data.data || "Checkout failed.");
                return;
            }

            dispatch(actions.clearCart());
            setPurchaseMessage(`Purchase completed. Order #${response.data.data.orderId}. Charged $${Number(response.data.data.totalAmount).toFixed(2)}.`);
        } catch (error) {
            setPurchaseMessage(error?.response?.data?.data || "Checkout failed.");
        } finally {
            setIsPurchasing(false);
        }
    };

    const clearCart = () => {
        if (cart.item.length === 0) {
            setPurchaseMessage("Your cart is already empty.");
            return;
        }

        dispatch(actions.clearCart());
        setPurchaseMessage("Cart cleared.");
    };

    const updateQuantity = (id, delta) => {
        dispatch(actions.updateCartItemQuantity(id, delta));
        setPurchaseMessage("");
    };

    const removeItem = (id) => {
        dispatch(actions.removeCartItem(id));
        setPurchaseMessage("Item removed from cart.");
    };

    return (
        <div className="container cart-page">
            <h3>Shopping Cart</h3>
            {cart.item.length === 0 ? (
                <p>No items in your cart.</p>
            ) : (
                <>
                    <div className="cart-table">
                        <div className="cart-row cart-header">
                            <span>Product</span>
                            <span>Price</span>
                            <span>Quantity</span>
                            <span>Total</span>
                            <span>Action</span>
                        </div>
                        {cart.item.map((item) => (
                            <div className="cart-row" key={item.Id}>
                                <span>{item.name}</span>
                                <span>${Number(item.price).toFixed(2)}</span>
                                <span className="cart-qty-controls">
                                    <button className="btn btn-sm btn-outline-secondary" onClick={() => updateQuantity(item.Id, -1)}>-</button>
                                    <span>{item.quantity}</span>
                                    <button className="btn btn-sm btn-outline-secondary" onClick={() => updateQuantity(item.Id, 1)}>+</button>
                                </span>
                                <span>${Number(item.itemtotal).toFixed(2)}</span>
                                <span>
                                    <button className="btn btn-sm btn-danger" onClick={() => removeItem(item.Id)}>Remove</button>
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="cart-summary">
                        <p>Total items: {cart.totalItems}</p>
                        <p>Total quantity: {cart.totalQuantity}</p>
                        <p>Grand total: ${cart.itemPriceTotal.toFixed(2)}</p>
                        <button className="btn btn-success" onClick={simulatePurchase} disabled={isPurchasing}>
                            {isPurchasing ? "Processing..." : "Simulate Purchase"}
                        </button>
                        <button className="btn btn-secondary ml-2" onClick={clearCart}>Clear Cart</button>
                    </div>
                </>
            )}
            {purchaseMessage && <p className="cart-message">{purchaseMessage}</p>}
        </div>
    )
}

export default Cart;