import React,{Component} from 'react';
import './App.css';

export default class App extends Component {
  state = {counter:0,
  }
  incrementCounter = () => {
   let c = this.state.counter;
   c++;
   this.setState({counter:c});
  }
  componentDidMount() {
    console.log("Component Did Mount called");
  }
  componentWillUnmount() {
    console.log("Component Will Unmount called");
  }

  shouldComponentUpdate() {
    return true;
  }

  render() {
    console.log("Render method called");
    return (
      <div className="App">
        <h1>Welcome to React Class Component</h1>
        <h1>{this.state.counter}</h1>
        <button onClick={this.incrementCounter}>Increment</button>
      </div>
    );  
  }
}