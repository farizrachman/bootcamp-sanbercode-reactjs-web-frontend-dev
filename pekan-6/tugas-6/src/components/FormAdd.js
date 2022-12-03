import axios from 'axios';
import React, { useState } from 'react';

function FormAdd({ fetchProducts }) {
	const [input, setInput] = useState({
		nama: "",
		harga: 0,
		is_diskon: false,
		harga_diskon: 0,
		stock: "",
		image_url: '',
	});
	const [loading, setLoading] = useState(false);

	const onChangeInput = event => {
		setInput({ ...input, [event.target.name]: event.target.value });
	};

	const onSubmit = async () => {
		setLoading(true);
		try {
			const response = await axios.post('http://arhandev.xyz/public/api/products', {
				nama: input.nama,
				harga: input.harga,
				is_diskon: input.is_diskon,
				harga_diskon: input.harga_diskon,
				stock: input.stock,
				image_url: input.image_url,
			});
			alert('Berhasil membuat Product');
			fetchProducts();
			setLoading(false);
			// setInput({
			// 	nama: "",
			// 	harga: 0,
			// 	is_diskon: false,
			// 	harga_diskon: 0,
			// 	stock: "",
			// 	image_url: "",
			// });
		} catch (error) {
			console.log(error);
			alert(error.response.data.info);
			setLoading(false);
		}
	};

	const [hasPromo, setHasPromo] = useState(false);
	const onChangeCheckBox = (e) => {
		setHasPromo(e.target.checked);
	};


	return (
		<div className="form">
			<h2 style={{ textAlign: 'center' }}>Membuat Product</h2>
			<form className="form-input">
				<div className="form-input-group">
					<label>Nama:</label>
					<input type="text" onChange={onChangeInput} name="nama" placeholder="Masukkan nama barang" />
				</div>
				<div className="form-input-group">
					<label>Harga:</label>
					<input
						type="number"
						placeholder="0"
						onChange={onChangeInput}
						name="harga"
					/>
				</div>
				<div className="form-input-group">
					<label>Aktifkan Diskon:</label>
					<input style={{ marginLeft: '-10px' }} type="checkbox" checked={hasPromo} onChange={onChangeCheckBox} value="1" /><span> </span>
				</div>
				{hasPromo && (
					<div className="form-input-group">
						<label>Harga Diskon:</label>
						<input type="number" placeholder="0" onChange={onChangeInput} name="harga_diskon" />
					</div>
				)}
				<div className="form-input-group">
					<label>Stock:</label>
					<input
						type="number"
						placeholder="0"
						onChange={onChangeInput}
						name="stock"
					/>
				</div>
				<div className="form-input-group">
					<label>Image Url:</label>
					<input
						type="text"
						placeholder="Masukkan link gambar"
						onChange={onChangeInput}
						name="image_url"
					/>
				</div>
				<div className="button-container">
					<button onClick={onSubmit} disabled={loading} type="button">
						{loading === true ? 'Loading...' : 'Create'}
					</button>
				</div>
			</form>
		</div>
	);
}

export default FormAdd;
