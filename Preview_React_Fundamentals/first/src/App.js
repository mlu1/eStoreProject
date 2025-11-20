import PersonInfo from './components/Person'
import React,{useState} from 'react'
import './App.css'

function App() {
  function initialState(){ 
    console.log('expensive' + Date.now())  
    return 0;
    }
  
  const [i,setCount]  =  useState(()=>initialState())
  const [flag,setFlag]  = useState(true)
    
  const chagngedCounter=(op)=>{
      if(op=== '+'){ 
        setCount(i+1);
      }
      else{
        setCount(i-1)
      }
   }
  return (
    <div className="App">
      <h2>{i}</h2>
      <button className="cbtn" onClick={()=>chagngedCounter('+')}><span>Increment</span></button>
      <button className="cbtn" onClick={()=>chagngedCounter('-')}><span>Decrement</span></button>  
      <h2>{flag.toString()}</h2>
      <button onClick={()=>{setFlag(!flag)}}>Toggle</button>
    </div>
  );
}
export default App;
