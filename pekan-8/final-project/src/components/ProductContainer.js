// import axios from 'axios';
import React, { useContext, useEffect } from 'react';
import Product from './Product';
import { GlobalContext } from '../context/GlobalContext';
import Loading from './Loading';
import { Layout } from 'antd';
const { Content } = Layout;

function ProductContainer() {
	const { data, fetchProducts, loading } = useContext(GlobalContext);

	useEffect(() => {
		fetchProducts();
	}, []);

	return loading ? (
		<Loading />
	) : (
		<Layout className="layout"
			// style={{
			// 	backgroundColor: '#F3FAFF',
			// }}
		>
			<Content
				style={{
					backgroundColor: '#F3FAFF',
					padding: '0 50px',
				}}
			>
				<div className="my-12 w-10/12 mx-auto">
					{/* <div className="container"> */}
					{/* <h1 className="text-2xl font-bold">Catalog Product</h1> */}
					<div className="flex justify-between">
						<h1 className="text-3xl font-bold">Catalog Product</h1>
						<a href="/products">
							<button className="px-4 py-2 bg-primary bg-sky-500 border-primary text-lg border rounded-xl text-white">See More</button>
						</a>
					</div>
					{data.map((item, index) => {
						return <Product
							nama={item.nama}
							harga={item.harga}
							harga_diskon={item.harga_diskon}
							image_url={item.image_url}
							stock={item.stock} is_diskon={item.is_diskon}
						/>;
					})}

					{/* </div> */}
				</div>
			</Content>
		</Layout>
	);

}

export default ProductContainer;
