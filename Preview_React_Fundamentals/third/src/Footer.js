import React from "react";

function Footer(){
console.log("Footer Component Rendered")
const fStyle={
    border:'2px solid green',
    textAlign:'center',
    color:'grey',
    width:'100%'
}
return(
    <div>
        <h4 style={fStyle}>Display Footer Section</h4>
    </div>
)
}

export default React.memo(Footer);