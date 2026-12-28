const express = require('express');
const orders = express.Router();
const database = require('../Database');
const authenticate = require('../Middleware/authenticate');

const pool = database.connection.promise();

const ensureOrdersTables = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS orders (
            id INT NOT NULL AUTO_INCREMENT,
            userid INT NOT NULL,
            totalitems INT NOT NULL,
            totalquantity INT NOT NULL,
            totalamount DECIMAL(10,2) NOT NULL,
            status VARCHAR(50) NOT NULL DEFAULT 'SIMULATED_PAID',
            createdat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id)
        )
    `);

    await pool.query(`
        CREATE TABLE IF NOT EXISTS order_items (
            id INT NOT NULL AUTO_INCREMENT,
            orderid INT NOT NULL,
            productid INT NOT NULL,
            productname VARCHAR(255) NOT NULL,
            unitprice DECIMAL(10,2) NOT NULL,
            quantity INT NOT NULL,
            itemtotal DECIMAL(10,2) NOT NULL,
            PRIMARY KEY (id),
            KEY idx_order_items_orderid (orderid)
        )
    `);
};

orders.post('/checkout', authenticate, async (req, res) => {
    const appData = { isError: false, data: {} };
    const { items } = req.body || {};
    if (!Array.isArray(items) || items.length === 0) {
        appData.isError = true;
        appData.data = 'Cart items are required for checkout.';
        return res.status(400).json(appData);
    }

    const normalizedItems = items.map((item) => ({
        productId: Number(item.Id),
        name: String(item.name || ''),
        unitPrice: Number(item.price),
        quantity: Number(item.quantity)
    }));

    const invalidItem = normalizedItems.find((item) => (
        !item.productId
        || !item.name
        || Number.isNaN(item.unitPrice)
        || Number.isNaN(item.quantity)
        || item.quantity <= 0
    ));

    if (invalidItem) {
        appData.isError = true;
        appData.data = 'One or more cart items are invalid.';
        return res.status(400).json(appData);
    }

    let connection;
    try {
        await ensureOrdersTables();
        connection = await pool.getConnection();
        await connection.beginTransaction();

        const totalItems = normalizedItems.length;
        const totalQuantity = normalizedItems.reduce((sum, item) => sum + item.quantity, 0);
        const totalAmount = normalizedItems.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);

        const [orderResult] = await connection.query(
            'INSERT INTO orders (userid, totalitems, totalquantity, totalamount, status) VALUES (?, ?, ?, ?, ?)',
            [req.user.id, totalItems, totalQuantity, totalAmount, 'SIMULATED_PAID']
        );

        for (const item of normalizedItems) {
            await connection.query(
                'INSERT INTO order_items (orderid, productid, productname, unitprice, quantity, itemtotal) VALUES (?, ?, ?, ?, ?, ?)',
                [
                    orderResult.insertId,
                    item.productId,
                    item.name,
                    item.unitPrice,
                    item.quantity,
                    item.unitPrice * item.quantity
                ]
            );
        }

        await connection.commit();
        appData.data = {
            orderId: orderResult.insertId,
            totalItems,
            totalQuantity,
            totalAmount: Number(totalAmount.toFixed(2)),
            status: 'SIMULATED_PAID'
        };
        return res.status(201).json(appData);
    } catch (error) {
        if (connection) {
            await connection.rollback();
        }
        console.log('Checkout error:', error);
        appData.isError = true;
        appData.data = error;
        return res.status(500).json(appData);
    } finally {
        if (connection) {
            connection.release();
        }
    }
});

orders.get('/my-orders', authenticate, async (req, res) => {
    const appData = { isError: false, data: [] };
    try {
        await ensureOrdersTables();
        const [rows] = await pool.query(
            `SELECT
                o.id AS orderid,
                o.totalitems,
                o.totalquantity,
                o.totalamount,
                o.status,
                o.createdat,
                oi.id AS orderitemid,
                oi.productid,
                oi.productname,
                oi.unitprice,
                oi.quantity,
                oi.itemtotal
             FROM orders o
             LEFT JOIN order_items oi ON oi.orderid = o.id
             WHERE o.userid = ?
             ORDER BY o.id DESC, oi.id ASC`,
            [req.user.id]
        );

        const groupedOrders = rows.reduce((accumulator, row) => {
            if (!accumulator[row.orderid]) {
                accumulator[row.orderid] = {
                    orderId: row.orderid,
                    totalItems: row.totalitems,
                    totalQuantity: row.totalquantity,
                    totalAmount: Number(row.totalamount),
                    status: row.status,
                    createdAt: row.createdat,
                    items: []
                };
            }

            if (row.orderitemid) {
                accumulator[row.orderid].items.push({
                    productId: row.productid,
                    productName: row.productname,
                    unitPrice: Number(row.unitprice),
                    quantity: row.quantity,
                    itemTotal: Number(row.itemtotal)
                });
            }
            return accumulator;
        }, {});

        appData.data = Object.values(groupedOrders);
        return res.status(200).json(appData);
    } catch (error) {
        console.log('Load my-orders error:', error);
        appData.isError = true;
        appData.data = error;
        return res.status(500).json(appData);
    }
});

module.exports = orders;
