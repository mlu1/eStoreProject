const ListItem=(props)=>{
    return(
        <div>
            <li>{props.product.pname} - ${props.product.price}</li>
        </div>
    )
}

export default ListItem;