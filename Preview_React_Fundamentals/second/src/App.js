import React, { useState,useEffect} from 'react';
import './App.css';

export default function App() {
    const [cTime, setTime] = useState(new Date().toLocaleTimeString().toLocaleTimeString);
    const [mFlag, setMFlag] = useState(true);
    const [cnt, setCnt] = useState(0);

    let gCnt = 0;
    useEffect(() => {
        setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);
     } , []);
     
     useEffect(() => {
        console.log('global counter changed:' +gCnt++);
     },[cnt]);  

    return (
      <div className="App">
        <h1>Counter Practice</h1>
        <h1>{cnt+''+' - '+' '+mFlag.toString()}</h1>
        <h2>Current Time is : {cTime} </h2>
        <button onClick={() => {setTime(new Date().toLocaleTimeString())}}>Update Time</button>
        <button onClick={() => {setCnt(cnt + 1)}}>Increment Counter</button>
        <button onClick={() => {setMFlag(!mFlag)}}>Toggle Flag</button>
      </div>
    );  
}