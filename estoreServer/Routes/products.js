const express = require('express');
const product = express.Router();
const database = require('../Database');

product.get("/getCategories",(req,res)=>{
    let appData = {
        isError:false,
        data:[]
    };
    database.connection.getConnection((err,connection)=>{
        if(err){
            appData.isError = true;
            appData.data = err;
            res.status(500).json(appData);
        }else{
            connection.query('Select * from categories',(error,rows)=>{
                connection.release();
                if(error){
                    console.log('Database query error:', error);
                    appData.isError = true;
                    appData.data = error;
                    res.status(500).json(appData);
                } else {
                    appData.data = rows;
                    res.status(200).json(appData);
                }
            });
        }
    })
})

product.get("/getProducts",(req,res)=>{
    let appData = {
        isError:false,
        data:[]
    };
    database.connection.getConnection((err,connection)=>{
        if(err){
            appData.isError = true;
            appData.data = err;
            res.status(500).json(appData);
        }else{
            connection.query(
                `SELECT 
                    p.*,
                    c.category AS subcategory,
                    parent.category AS maincategory
                 FROM products p
                 LEFT JOIN categories c ON c.categoryid = p.categoryid
                 LEFT JOIN categories parent ON parent.categoryid = c.parentcategoryid`,
                (error,rows)=>{
                connection.release();
                if(error){
                    console.log('Database query error:', error);
                    appData.isError = true;
                    appData.data = error;
                    res.status(500).json(appData);
                } else {
                    appData.data = rows;
                    res.status(200).json(appData);
                }
            });
        }
    }) 
})

module.exports = product;