import React from 'react';
import {useLocation} from 'react-router-dom';

const NoMatch = () => { 
    const location = useLocation();
    console.log("NoMatch Location Object:",location);
    return( 
        <div>No Match Found {location.pathname}</div>
    )
}
export default NoMatch;