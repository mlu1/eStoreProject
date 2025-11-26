import './App.css';
import {Route,Routes,NavLink,Redirect} from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Tutorials from './components/Tutorials';
import TDetails from './components/TDetails';
import NoMatch from './components/NoMatch';

function App() {
  return (
    <div className="App">
      <div className ="navbar">
        <ul className="ul-menu">
          <li className="li-menu"><NavLink  
            activeclassname="selected"
            activestyle={{fontWeight: 'bold',
            color:'red'
          }}  to='/home'>Home</NavLink></li>
          <li className="li-menu"><NavLink  activeclassname="selected" activestyle={{fontWeight: 'bold',
            color:'red'
          }} to='/about'>About</NavLink></li>
          <li className="li-menu"><NavLink 
            activeclassname="selected"
            activestyle={{fontWeight: 'bold',
            color:'red'}}
            to='/tutorials'>Tutorials</NavLink></li>
      </ul>
      <Routes>
        <Route path='/home' element = {<Home />}>
        </Route>

        <Route path='/about' element = {<About />}>
        </Route>

        <Route path='/tutorials' element = {<Tutorials/>}>
        </Route>

        <Route path = '/tutorials/:title' element = {<TDetails />}></Route>
        <Route path='*' element = {<NoMatch />}></Route>
      </Routes>
      </div>
      
    </div>
  );
}
export default App;