const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.json());
app.use('/Upload', express.static(require('path').join(__dirname, 'Upload')));
const product = require('./Routes/products');
const auth = require('./Routes/auth');
const orders = require('./Routes/orders');
app.use('/product/api',product);
app.use('/auth/api', auth);
app.use('/orders/api', orders);

const PORT = process.env.PORT || 5000;
const server =app.listen(PORT,()=>{
    console.log('App is running on port - '+PORT)
})


