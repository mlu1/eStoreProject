import React from 'react';
import '../App.css';

const Total = (props) =>{
    return (<div className='customDiv'>  
        <h2>Total Component</h2>
        <hr/>
        <h3>Total Amount: {props.total}</h3>
        </div>
        );
} 
export default Total;