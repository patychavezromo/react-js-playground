import React from "react";

function Product(props){
    return(
        <>
            <h2>{props.product.name}</h2>
            <p>{props.product.price.toLocaleString("en-Us", {style:"currency", currency:"USD"})}
            - {props.product.description}</p>
        </>
    )
}

export default Product;