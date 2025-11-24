import React,{useEffect, useRef,useCallback} from'react' 
import './App.css';
import Header from './Header';
import Footer from './Footer';
import DisplayCounter from './DisplayCounter';
import DisplayFlag from './DisplayFlag';
import ChangeState from './ChangeState';

export default function App() {
  const [cnt,setCnt]=React.useState(0)
  const [mFlag,setMFlag]=React.useState(true) 
  
  const inputElem=useRef(null)
   useEffect(() => {
      inputElem.current.focus()
   }, [])

   const ChangeCnt = useCallback(() => {
      setCnt(cnt + 1)
   },[cnt])

   const ChangeFlag = useCallback(() => {
      setMFlag(!mFlag)
   },[mFlag])
 
  return(
      <div className="App">
         <input type="text"/>
         <hr/> 
         <input type="text" ref={inputElem}/>
         <hr/>
         <button onClick={() => inputElem.current.focus()}>Set Focus</button>

         <div>
            <Header/>
            <DisplayCounter props={{counter:cnt}}/>
            <DisplayFlag props={{flag:mFlag}}/>
            <ChangeState caption="Change Cnt" click={ChangeCnt}/>
            <ChangeState caption="Change Flag" click={ChangeFlag}/>
            <Footer/>
        </div> 
      
      </div>
      


    )
}



