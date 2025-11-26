import React from 'react';
import {useParams,useNavigate,useLocation} from 'react-router-dom';
import './Tutorials.css';

const  TDetails =()=>{
    
    function useQuery(){
        return new URLSearchParams(useLocation().search); 
    }

    const location = useLocation();
    console.log("TDetails Location Object:",location);  
    const query = useQuery();
    console.log("TDetails Query Param Price:",query.get("price"));
    const params = useParams();
    const navigate = useNavigate();
    console.log("TDetails Params Object:",params);  
    return(
        <div>
            <h1>Tutorial Details: {params.title} - Price: {query.get("price")}</h1>
            <button className="btn-class" onClick={() => navigate(-1)}>Go Back</button>
            <button className="btn-class" onClick={() => navigate('/home')}>Home</button>
        </div>
    )
}

export default TDetails;