import React from "react";
// import axios from "axios"

const Product = (props) => {
    return (
        <div class="catalog">
            <div class="content">
                <p class=""><img src={props.image_url} alt={props.nama} /></p>
                <h2 >{props.nama}</h2>
                <p>{props.is_diskon} == true ? <p>{props.harga_diskon}</p> : <p class="title">{props.harga}</p></p>
                <p class="stock">Stock: {props.stock}</p>
            </div>
        </div>
    )
}

export default Product;