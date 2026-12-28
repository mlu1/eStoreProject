import React, { useEffect, useState } from "react";
import axios from "axios";
import { getAuthToken, getLoggedInUser } from "../../utils/authSession";
import "./_orders.scss";

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [statusMessage, setStatusMessage] = useState("Loading your orders...");

    useEffect(() => {
        const loadOrders = async () => {
            const token = getAuthToken();
            const user = getLoggedInUser();
            if (!token || !user) {
                setStatusMessage("Please sign in to view your orders.");
                return;
            }

            try {
                const response = await axios.get("https://estore-api-production.up.railway.app/orders/api/my-orders", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (response?.data?.isError) {
                    setStatusMessage(response.data.data || "Unable to load orders.");
                    return;
                }

                const orderList = response.data.data || [];
                setOrders(orderList);
                setStatusMessage(orderList.length ? "" : "No orders yet.");
            } catch (error) {
                setStatusMessage(error?.response?.data?.data || "Unable to load orders.");
            }
        };

        loadOrders();
    }, []);

    return (
        <div className="container orders-page">
            <h3>My Orders</h3>
            {statusMessage && <p>{statusMessage}</p>}
            {orders.map((order) => (
                <div className="order-card" key={order.orderId}>
                    <div className="order-header">
                        <span>Order #{order.orderId}</span>
                        <span>{order.status}</span>
                    </div>
                    <div className="order-meta">
                        <span>Total items: {order.totalItems}</span>
                        <span>Total qty: {order.totalQuantity}</span>
                        <span>Total: ${Number(order.totalAmount).toFixed(2)}</span>
                    </div>
                    <div className="order-items">
                        {order.items.map((item) => (
                            <div className="order-item" key={`${order.orderId}-${item.productId}`}>
                                <span>{item.productName}</span>
                                <span>${Number(item.unitPrice).toFixed(2)} x {item.quantity}</span>
                                <span>${Number(item.itemTotal).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Orders;
