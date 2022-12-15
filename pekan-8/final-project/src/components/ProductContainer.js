// import axios from 'axios';
import React, { useContext, useEffect } from 'react';
import Product from './Product';
import { GlobalContext } from '../context/GlobalContext';

function ProductContainer() {
	const { data, fetchProducts, loading } = useContext(GlobalContext);

	useEffect(() => {
		fetchProducts();
	}, []);

	return loading ? (
		<div style={{ textAlign: 'center', fontSize: '40px', margin: '20px' }}>Loading.....</div>
	) : (
		<div className="container">
			<h1>Catalog Product</h1>
			{data.map((item, index) => {
				return <Product
					nama={item.nama}
					harga={item.harga}
					harga_diskon={item.harga_diskon}
					image_url={item.image_url}
					stock={item.stock} is_diskon={item.is_diskon}
				/>;
			})}
			{/* {data.map((item, index) => {
				return <Product item={item} />;
			})} */}

		</div>
	);

}

export default ProductContainer;
