import * as actionTypes from "./types"
import axios from "axios"

export const getProductCatgories =()=> async(dispatch)=>{
     let tempCat = [];
    await axios({
        method: "get",
        url: "https://estore-api-production.up.railway.app/product/api/getCategories"
    }).then((res) => {
        console.log("RESPONSE FROM API", res.data);

        let parentCat = res.data.data.filter(x => x.parentcategoryid === null);
        console.log('PARENT',parentCat);
        console.log('TEMP_CAT_BEFORE',res.data.data.filter(x=>x.parentcategoryid === 1).map(y=>{
            return {
                Id:y.categoryid,
                Name:y.category
            }
        })) 


        parentCat.map((item) => {
        
            let t = {
                Id: item.id,
                Category: item.category,
                SubCategory: res.data.data.filter(x=>x.parentcategoryid === item.categoryid).map(y=>{
                    return {
                        Id:y.categoryid,
                        Name:y.category
                    }
                }) 
            }
            console.log('TEMP_CAT',t)
            return (tempCat.push(t));
        })
    }

    ).catch((err) => {
        console.log("RESPONSE ERROR", err);
    })


    dispatch({
        type:actionTypes.PRODUCT_CATEGORY,
        data:tempCat
    })
}

export const getProducts =()=> async(dispatch)=>{
    await axios({
        method: "get",
        url: "https://estore-api-production.up.railway.app/product/api/getProducts"  
        }).then((res) => {
            try{
                let productsList = res.data.data.map((item)=>{
                    return {
                        Id:item.id,
                        categoryId:item.categoryid,
                        imageSrc:`https://estore-api-production.up.railway.app/${item.productimg}`,
                        name:item.productname,
                        price:item.price,
                        mainCategory: item.maincategory || ""
                    }
                })
                dispatch(_getProducts(productsList))
                dispatch(_getFilteredProducts(productsList))
            }
            catch(ex){
                console.log("ERROR",ex)
            }
        }).catch((err) => {
            console.log("RESPONSE ERROR", err);
        })
}

export const _getProducts =(data)=>{
    return{
        type:actionTypes.PRODUCT,
        data
    }
}

export const _getFilteredProducts =(data)=>{
    return{
        type:actionTypes.FILTER_PRODUCT,
        data
    }
}

export const filterAndSortProducts = (products, options = {}) => {
    const {
        searchText = "",
        category = "ALL",
        sortBy = "NONE"
    } = options;

    const normalizedSearch = searchText.trim().toLowerCase();
    const normalizedCategory = category.toLowerCase();

    let filtered = products.filter((item) => {
        const categoryMatched = category === "ALL"
            ? true
            : (item.mainCategory || "").toLowerCase() === normalizedCategory;
        const searchMatched = normalizedSearch
            ? (item.name || "").toLowerCase().includes(normalizedSearch)
            : true;
        return categoryMatched && searchMatched;
    });

    if (sortBy === "PRICE_ASC") {
        filtered = [...filtered].sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "PRICE_DESC") {
        filtered = [...filtered].sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === "NAME_ASC") {
        filtered = [...filtered].sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    }

    return filtered;
}

export const applyFilter =(param,data)=> (dispatch)=>{
    let query = buildQuery(param);
    console.log("BUILT QUERY",query)

    let filteredData = filterData(data.products,query);
    console.log("FILTERED DATA",filteredData)
    dispatch(_getFilteredProducts(filteredData)) 

}

const buildQuery =(filter)=>{
    let query ={}
    for (let key in filter){
        query[key]=filter[key]   
    }
    return query;
}

const filterData =(data,query)=>{
    const keysHavingMinMax = ['price']
    
    const filteredData = data.filter(item=>{
        for (let keys in query){
            if (query[keys] === undefined) return false;
            else if (keysHavingMinMax.includes(keys)){
                if (query[keys]['min'] !==null && item[keys]<query[keys]['min']) return false;
                else if (query[keys]['max'] !== null && item[keys]>query[keys]['max']) return false;
            }
            else if (!query[keys].includes(item[keys]))return false;
            }
            return true;   
    });
    return filteredData;
}
