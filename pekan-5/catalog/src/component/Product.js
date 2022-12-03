import React from "react";
// import axios from "axios"

const Product = (props) => {
    // console.log(props);
    return (
        <div class="catalog">
            <div class="content">
                <p><img src={props.image_url} alt={props.nama} /></p>
                <h2 >{props.nama}</h2>
                { 
                    (props.is_diskon == 'true')
                        ? <p>Rp. {props.harga_diskon}</p>
                        : <p>Rp. {props.harga}</p>
                }
                <p class="stock">Stock: {props.stock}</p>
            </div>
        </div>
    )
}

export default Product;