import React,{useEffect, useState} from "react";
import './_sidebar.scss';
import {useSelector,useDispatch} from "react-redux"
import * as actions from "../../redux/actions/product"

const SideBar=()=>{
    const dispatch = useDispatch();
    const {product} = useSelector((obj)=>obj)
    const [categoryFilter, setCategoryFilter] = useState([])
    const [filter, setFilter] = useState({})


    useEffect(()=>{
        dispatch(actions.getProductCatgories())
    },[])

    const applyFilter=(item)=>{
       let tmpFilter ={
        ...filter,
        categoryId:item.map(x=>x.Id)
       }
       setFilter(tmpFilter)

       if(tmpFilter.categoryId.length > 0)
        dispatch(actions.applyFilter(tmpFilter,product))
       else
        dispatch(actions.applyFilter(null,product))
       
       console.log("APPLY FILTER",tmpFilter)
    }
    
    const checkboxchange=(e,item)=>{
        console.log("CHECKBOX CHANGE",e.target.checked)
        let categories = [...categoryFilter]
        let index = categories.findIndex(item=>item.Id >= e.target.value)
        if (!e.target.checked && index>-1){
           categories = categories.slice(0,index).concat(categories.slice(index+1,categories.length))
        }
        else if(e.target.checked){
            categories.push(item)
        }
        setCategoryFilter(categories);
        applyFilter(categories);
    }

    console.log("CATEGORIES", product.SubCategory);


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
                                    <a href ={null}>{item.Category}</a>
                                </div>
                                <div className="card-body">
                                    <ul>
                                        {
                                            item.SubCategory.map((subitem,indx)=>{
                                                return(<li key={indx}>
                                                    {/*<a onClick={() => applyFilter(subitem)}>{subitem.Name}</a>}*/}
                                                    <div className="form-check">
                                                        <input type="checkbox" value = {subitem.Id} name = {subitem.Name}  className="form-check-input" onChange={(e) => checkboxchange(e,subitem)}/>    
                                                        <label className="form-check-label" style={{color:'black'}}>{subitem.Name}</label>
                                                    </div>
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