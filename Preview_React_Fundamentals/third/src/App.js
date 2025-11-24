import React,{Component} from'react' 
import './App.css';


export default class App extends Component{
  constructor(props){
    super(props)
    this.inputElem = React.createRef();
  }
  componentDidMount(){
    this.inputElem.current.focus()
  }
  render(){
    return(
      <div className="App">
         <input type="text"/>
         <hr/> 
         <input type="text" ref={this.inputElem}/>
         <hr/>
         <button onClick={() => this.inputElem.current.focus()}>Set Focus</button>
      </div>
    )
  }
}


