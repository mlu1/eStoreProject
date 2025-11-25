let arr = [2,3,4,5,6]

//method 1
arr.map(function(elem,index){
	console.log(index, elem)
})

//method 2
let mArr = arr.map(function(elem){
	return elem*elem;
});
console.log(mArr)

//method 3
let nArr = arr.map((elem)=>elem*elem)
console.log(nArr)

let fruits = ["Apple","Banana","Oranges","Peach","Mangoes"]

let lArr =  fruits.map(elem=>elem.length);
console.log(lArr)


let products = [
 {pCode:1,pName:"Apple"},
 {pCode:2,pName:"Banana"},
 {pCode:3,pName:"Grapes"},
 {pCode:4,pName:"Oranges"}
]
 

let pNames = products.map(elem=>elem.pName);
console.log(pNames);






 
