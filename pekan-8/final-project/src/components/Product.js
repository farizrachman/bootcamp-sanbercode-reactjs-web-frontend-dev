import React from 'react';

function Product(props) {
	return (
		<div className="product-content">
			<div className="image-container">
				<img src={props.image_url} alt={props.nama} />
				<div className="content-container">
					<h4>{props.nama}</h4>
					{
						(props.is_diskon === true)
							? <p style={{color: 'red'}}>Rp. {props.harga_diskon}</p>
							: <p>Rp. {props.harga}</p>
					}
					<p style={{color: 'blue'}}>Stock: {props.stock}</p>
				</div>
			</div>
			{/* <div class="card">
				<img src="img_avatar.png" alt="Avatar" style="width:100%">
					<div class="container">
						<h4><b>John Doe</b></h4>
						<p>Architect & Engineer</p>
					</div>
			</div> */}
		</div>
	);
}

export default Product;
