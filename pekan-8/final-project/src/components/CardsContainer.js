import React, { useContext, useState, useEffect } from 'react';
import axios from 'axios';
import Cards from './Cards';
import { GlobalContext } from '../context/GlobalContext';
import Loading from './Loading';
import { Layout } from 'antd';
const { Content } = Layout;

function CardsContainer() {
	const { data, loading, setLoading } = useContext(GlobalContext);
	const [dataCard, setDataCard] = useState([]);

	const fetchCards = async () => {
		setLoading(true);
		try {
			// const response = await axios.get('https://arhandev.xyz/public/api/final/products');
			const response = await axios.get('https://arhandev.xyz/public/api/final/products', {
				headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
				// params: {
				// 	per_page: 4
				// },
			});
			setDataCard(response.data.data);
			setLoading(false);
		} catch (error) {
			console.log(error);
			setLoading(false);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchCards();
	}, []);

	return loading ? (
		<Loading />
	) : (
		<Layout className="layout"
		>
			<Content
				style={{
					backgroundColor: '#F3FAFF',
					padding: '0 50px',
				}}
			>
				<div className="my-12 w-10/12 mx-auto">
					<div className="flex justify-between">
						<h1 className="text-3xl font-bold">Catalog Product</h1>
						{/* <a href="/products">
							<button className="px-4 py-2 bg-primary bg-sky-700 border-sky-700 text-lg border rounded-xl text-white">See More</button>
						</a> */}
					</div>
					<div className="mx-6 grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-6 gap-6 items-stretch">
						{dataCard.length === 0 ? (
							<h2 className="text-2xl font-bold text-red-800">Tidak ada product tersedia</h2>
						) : (
							
							dataCard.slice(0, 4).map((item, index) => {
								return <Cards
									id={item.id}
									nama={item.nama}
									// harga={item.harga}
									// harga_diskon={item.harga_diskon}
									harga_display={item.harga_display}
									harga_diskon_display={item.harga_diskon_display}
									image_url={item.image_url}
									stock={item.stock} is_diskon={item.is_diskon}
								/>;
							})
						)}
					</div>
				</div>
			</Content>
		</Layout>
	);

}

export default CardsContainer;
