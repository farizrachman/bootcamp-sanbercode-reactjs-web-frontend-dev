import React from 'react';

function Product(props) {
	return (
		<div className="product">
			<div className="image-container">
				<img src={props.image_url} alt={props.nama} />
				<h2 >{props.nama}</h2>
				{ 
                    (props.is_diskon == 'true')
                        ? <p>Rp. {props.harga_diskon}</p>
                        : <p>Rp. {props.harga}</p>
                }
                <p class="stock">Stock: {props.stock}</p>
			</div>
		</div>
	);
}

export default Product;
