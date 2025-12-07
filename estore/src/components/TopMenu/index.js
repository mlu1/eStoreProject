import React from "react";
import "./_topmenu.scss"
import {connect} from "react-redux"
import {getTopMenu} from "../../redux/actions/topMenu"

//const menu  = ["Home","Women","Men","Kids","Best Seller"]

const TopMenu=(props)=>{
    console.log(props)
    return(
    <>
    <header>
       <div className="menuHeader">
            <div className="row">
                <div className="col-xl-12 col-lg-12">
                    <nav className="menu">
                        <ul>
                            {
                                props.getMenu.data.map((item)=>(
                                    <li key ={` _ ${item}`}> 
                                        <a href=""> {item}</a> 
                                    </li>
                                )
                            )}        
                        </ul>
                    </nav>
                </div>
            </div>
       </div>
    </header>
    </>
    )
}

const mapStateToProps = (state) =>{
    return state
}

const mapDispatchToProps = (dispatch)=>{
    return{
        getMenu:dispatch(getTopMenu())
    }
}
export default connect(mapStateToProps,mapDispatchToProps)(TopMenu)