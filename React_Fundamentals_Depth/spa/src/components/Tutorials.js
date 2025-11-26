
import {Link,useMatch} from 'react-router-dom';
import './Tutorials.css';

const Tutorials =()=>{
    const {path,url}  = useMatch("/tutorials/");
    console.log("Tutorials Path:",url);
    return(
        <div className="tdetails">
            <ul>
                <li><Link to={`${url}regex?price=$50`}>Regular Expressions</Link></li>
                <li><Link to={`${url}debugging?price=$100`}>Debugging</Link></li>
                <li><Link to={`${url}ts?price=$150`}>Mastering Typescript</Link></li>
                <li><Link to={`${url}js?price=$200`}>Javascript Marathon Interview Questions</Link></li>
                <li><Link to={`${url}react?price=$250`}>Mastering React</Link></li>
            </ul>
        </div>
        )
}
export default Tutorials;