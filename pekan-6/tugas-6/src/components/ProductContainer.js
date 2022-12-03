// import axios from 'axios';
import React, { useContext } from 'react';
import Product from './Product';
import { GlobalContext } from '../context/GlobalContext';

function ProductContainer() {
	const { counter, data, fetchProducts } = useContext(GlobalContext);

	return (
		<div className="product-container">
			<h1>Catalog Product</h1>
			{data.map((item, index) => {
				// console.log(item);
				return <Product
					nama={item.nama}
					harga={item.harga}
					harga_diskon={item.harga_diskon}
					image_url={item.image_url}
					stock={item.stock} is_diskon={item.is_diskon}
				/>;
			})}
		</div>
	);
}

export default ProductContainer;
