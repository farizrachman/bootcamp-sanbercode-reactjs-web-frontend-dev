import React from 'react';
import { Card } from 'antd';

function Product(props) {
	const { Meta } = Card;

	return (
		// <div className="product-content">
		// 	<div className="image-container">
		// 		<img src={props.image_url} alt={props.nama} />
		// 		<div className="content-container">
		// 			<h4>{props.nama}</h4>
		// 			{
		// 				(props.is_diskon === true)
		// 					? <p style={{color: 'red'}}>Rp. {props.harga_diskon}</p>
		// 					: <p>Rp. {props.harga}</p>
		// 			}
		// 			<p style={{color: 'blue'}}>Stock: {props.stock}</p>
		// 		</div>
		// 	</div>
		// </div>
		<div className="mx-6 grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-6 gap-6 items-stretch">
			<Card
				hoverable
				style={{
					width: 240,
				}}
				cover={<img src={props.image_url} alt={props.nama} />}
			>
				<h4 className="text-xl font-bold truncate">{props.nama}</h4>
				{
					(props.is_diskon === true)
						? <p>
							<span style={{ color: 'red' }}><em>Rp. {props.harga}</em></span>
							<span style={{ color: 'blue' }}>Rp. {props.harga_diskon}</span>

						</p>
						: <p style={{ color: 'blue' }}>Rp. {props.harga}</p>
				}
				{/* <Meta title={props.nama} description="www.instagram.com" /> */}
				<p style={{ color: 'blue' }}>Stock: {props.stock}</p>

			</Card>
		</div>
	);
}

export default Product;
