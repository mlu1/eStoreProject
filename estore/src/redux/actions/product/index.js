import * as actionTypes from "./types"
import axios from "axios"

const product = [{
    Id:1,
    name: "Product 1",
    imageSrc:require('../../../assets/img/shop/shop-1.jpg'),
    price:590.0,
    rating:5
    },{
    Id:2,
    name: "Product 2",
    imageSrc:require('../../../assets/img/shop/shop-2.jpg'),
    price:490.0,
    },{
    Id:3,
    name: "Product 3",
    imageSrc:require('../../../assets/img/shop/shop-3.jpg'),
    price:690.0
    },{
    Id:4,
    name: "Product 4",
    imageSrc:require('../../../assets/img/shop/shop-4.jpg'),
    price: 799.0,
    },{
    Id:5,
    name: "Product 5",
    imageSrc:require('../../../assets/img/shop/shop-5.jpg'),
    price:390.0,
    },{
    Id:6,
    name: "Product 6",
    imageSrc:require('../../../assets/img/shop/shop-6.jpg'),
    price:299.0,
    },{
    Id:7,
    name: "Product 7",
    imageSrc:require('../../../assets/img/shop/shop-7.jpg'),
    price: 699.0,
    },{
    Id:8,
    name: "Product 8",
    imageSrc:require('../../../assets/img/shop/shop-8.jpg'),
    price:799.0,
    },{
    Id:9,
    name: "Product 9",
    imageSrc:require('../../../assets/img/shop/shop-9.jpg'),
    price:899.0,
    }]  


const productCatgories = [
    {
        id:1,
        Category:'Kids',
        SubCategory:[{
            Id:1,
            Name:'Dresses'
        },  {
            Id:2,
            Name:'Jacket'
        }]
    },
    {
        id:2,
        Category:'Men',
        SubCategory:[{
            Id:1,
            Name:'TShirt'
        },  {
            Id:2,
            Name:'Jacket'
        }]
    }
]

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
    
    /**  dispatch({type:actionTypes.PRODUCT,
    data:product
    }) 
    */     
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
