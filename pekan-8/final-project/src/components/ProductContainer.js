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
					<div className="flex justify-between">
						<h1 className="text-3xl font-bold">All Products</h1>
					</div>
					<div className="mx-6 grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-6 gap-6 items-stretch">
						{data.map((item, index) => {
							return <Product
								id={item.id}
								nama={item.nama}
								harga={item.harga}
								harga_diskon={item.harga_diskon}
								image_url={item.image_url}
								stock={item.stock} is_diskon={item.is_diskon}
							/>;
						})}
						{/* {data.length === 0 ? (
							<h3 className="text-2xl font-bold">Tidak ada product tersedia</h3>
						) : (
							data.map((item, index) => {
								return <Product
									id={item.id}
									nama={item.nama}
									harga={item.harga}
									harga_diskon={item.harga_diskon}
									image_url={item.image_url}
									stock={item.stock} is_diskon={item.is_diskon}
								/>;
							})
						)} */}
					</div>
				</div>
			</Content>
		</Layout>
	);

}

export default ProductContainer;
