import PersonInfo from './components/Person'
import React,{useState} from 'react'
import './App.css'

function App() {
   const [sObj,setCount] = useState({
    cnt:0,
    mFlag:true
   }); 

 
  const chagngedCounter=(op)=>{
    let tC = sObj.cnt;  
    if(op === '+'){ 
        tC++
        setCount({...sObj,cnt:tC});
      }
    else{
        tC--
        setCount({...sObj,cnt:tC})
      }
   }
   
  return (
    <div className="App">
      <h2>Counter:{sObj.cnt}</h2>
      <button className="cbtn" onClick={()=>chagngedCounter('+')}><span>+</span></button>
      <button className="cbtn" onClick={()=>chagngedCounter('-')}><span>-</span></button>  
      <h2>{sObj.mFlag.toString()}</h2>
      <h3>{JSON.stringify(sObj)}</h3>
      <button onClick={()=>{setCount({...sObj,mFlag:!sObj.mFlag})}}>Toggle</button>
    </div>
  );
}
export default App;