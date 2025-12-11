import React,{useEffect} from "react";
import './_sidebar.scss';
import {useSelector,useDispatch} from "react-redux"
import * as actions from "../../redux/actions/product"

const SideBar=()=>{
    const {product} = useSelector((obj)=>obj)
    const dispatch = useDispatch();


    useEffect(()=>{
        dispatch(actions.getProductCatgories())
    },[])

    console.log("CATEGORIES", product);

    return(<div>
        <div className="sidebar_category">
            <div className="section-title">
                <h4>Categories</h4>
            </div>
            {
                product.categories.map((item,index)=>{
                return(    
            <div className="category_accordian" key={index}>
                <div className="accordian">
                    <div className="card">
                        <div className="card-heading">
                            <a>{item.Category}</a>
                        </div>
                        <div className="card-body">
                            <ul>
                                {
                                    item.SubCategory.map((subitem,indx)=>{
                                        return(<li key={indx}>
                                            <a href="#">{subitem.Name}</a>
                                        </li>)
                                    })
                                }
              
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
                )})
            }
        </div>
    </div>)
}

export default SideBar;