// import React from 'react';
import React, { useContext, useState, useEffect } from 'react';
import { Card } from 'antd';
import { Link } from 'react-router-dom';
import { GlobalContext } from '../context/GlobalContext';

function Cards(props) {
	// const { Meta } = Card;
	const [product, setProduct] = useState(false);
	const { data, setData, setEdit, fetchProducts, loading, setLoading } = useContext(GlobalContext);
	// console.log(props);

	const handleDetail = props => {
        setProduct(props);
    };

	return (
		<Link to={`/product/${props.id}`}>
			<Card
				bordered
				hoverable
				style={{
					// width: 230,
					height: 450,
					overflow: 'hidden',
				}}
				cover={<img src={props.image_url} alt={props.nama} className="w-full h-72 object-cover"
				/>}
			>
				<h1 className="text-xl font-bold truncate">{props.nama}</h1>
				{
					(props.is_diskon === 1)
						// (props.is_diskon === true)
						?
						<div>
							<p className="text-blue-800 text-sm -mb-1 line-through">Rp. {props.harga_display}</p>
							<p className="text-red-500 text-xl font-bold">Rp. {props.harga_diskon_display}</p>

						</div>
						: <p style={{ color: 'blue' }} className="text-xl text-blue-800 font-bold">Rp. {props.harga_display}</p>
				}
				<p className="text-lg text-blue-500 font-normal" >Stock: {props.stock}</p>

			</Card>
		</Link>

	);
}

export default Cards;
