import axios from 'axios';
import React, { useContext, useState } from 'react';
import { GlobalContext } from '../context/GlobalContext';
import { useNavigate } from 'react-router-dom';
import { Formik } from 'formik';
import * as Yup from 'yup';
import Loading from './Loading';

// const validationSchema = Yup.object({
const validationSchema = Yup.object({
	nama: Yup.string().required('Nama barang wajib diisi'),
	harga: Yup.number().typeError('Harga harus berupa angka').required('harga wajib diisi'),
	stock: Yup.number().typeError('Stock harus berupa angka').required('Stock barang wajib diisi'),
	category: Yup.string().required('Kategori barang wajib diisi'),
	image_url: Yup.string().required('Gambar wajib diisi').url(),
});

function FormAdd() {
	const { loading, setLoading } = useContext(GlobalContext);
	// const [loading, setLoading] = useState(false);
	const [hasPromo, setHasPromo] = useState(false);

	const navigate = useNavigate();

	const initialState = {
		nama: "",
		harga: 0,
		is_diskon: false,
		harga_diskon: 0,
		stock: 0,
		image_url: '',
	};

	const [input, setInput] = useState({
		nama: "",
		harga: 0,
		is_diskon: false,
		harga_diskon: 0,
		stock: 0,
		image_url: '',
	});

	// const onChangeCheckBox = (e) => {
	// 	setHasPromo(e.target.checked);
	// };

	const onChangeInput = event => {
		setInput({ ...input, [event.target.name]: event.target.value });
		if (event.target.name == !"is_diskon") {

			// setHasPromo({ ...input, is_diskon: event.target.checked });
			setHasPromo(event.target.checked);
		}
	};

	// const onSubmit = async () => {
	const onSubmit = async values => {
		setLoading(true);
		try {
			const response = await axios.post('https://arhandev.xyz/public/api/final/products', {
				nama: values.nama,
				harga: values.harga,
				is_diskon: values.is_diskon,
				harga_diskon: values.harga_diskon,
				stock: values.stock,
				image_url: values.image_url,
			},
				{ headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
			);
			alert('Berhasil membuat Product');
			navigate('/tables');
			setLoading(false);
		} catch (error) {
			console.log(error);
			alert(error.response.data.info);
			setLoading(false);
		} finally {
			setLoading(false);
		}

	};

	return loading ? (
		<Loading />
	) : (
		<div className="form">
			<h2 style={{ textAlign: 'center' }}>Membuat Product</h2>
			<Formik onSubmit={onSubmit} initialValues={initialState} validationSchema={validationSchema}>
				{params => {
					return (
						<form className="form-input">
							<div className="form-input-group">
								<label>Nama:</label>
								<input
									type="text"
									// onChange={onChangeInput}
									value={params.values.nama}
									onChange={params.handleChange}
									onBlur={params.handleBlur}
									name="nama"
									placeholder="Masukkan nama barang" />
								<div></div>
								{params.touched.nama && params.errors.nama && (
									<div className="error-message">{params.errors.nama}</div>
								)}
							</div>
							<div className="form-input-group">
								<label>Harga:</label>
								<input
									type="number"
									placeholder="0"
									// onChange={onChangeInput}
									value={params.values.harga}
									onChange={params.handleChange}
									onBlur={params.handleBlur}
									name="harga"
								/>
								<div></div>
								{params.touched.harga && params.errors.harga && (
									<div className="error-message">{params.errors.harga}</div>
								)}
							</div>
							<div className="form-input-group">
								<label>Aktifkan Diskon:</label>
								<input
									style={{ marginLeft: '-10px' }}
									type="checkbox"
									checked={hasPromo}
									onChange={onChangeInput}
									name="is_diskon" />
								<span> </span>
							</div>
							{hasPromo && (
								<div className="form-input-group">
									<label>Harga Diskon:</label>
									<input
										type="number"
										placeholder="0"
										onChange={onChangeInput}
										name="harga_diskon" />
								</div>
							)}
							<div className="form-input-group">
								<label>Stock:</label>
								<input
									type="number"
									placeholder="0"
									// onChange={onChangeInput}
									value={params.values.stock}
									onChange={params.handleChange}
									onBlur={params.handleBlur}
									name="stock"
								/>
								<div></div>
								{params.touched.stock && params.errors.stock && (
									<div className="error-message">{params.errors.stock}</div>
								)}
							</div>
							<div className="form-input-group">
								<label>Deskripsi:</label>
								<textarea
									name="description"
									rows="3"
									className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
									placeholder="Masukan description barang"
								>
								</textarea>
							</div>
							<div className="form-input-group">
								<label>Kategori Barang:</label>
								<select name="category" className="form-select appearance-none block w-full px-3 py-1.5 text-base font-normal text-gray-700 bg-white bg-clip-padding bg-no-repeat border border-solid border-gray-300 rounded transition ease-in-out m-0 focus:text-gray-700 focus:bg-white focus:border-blue-600 focus:outline-none"
								onChange={params.handleChange}
								onBlur={params.handleBlur}
								>
									<option selected>Pilih Kategori</option>
									<option value="1">Teknologi</option>
									<option value="2">Makanan</option>
									<option value="3">Minuman</option>
									<option value="4">Lainnya</option>
									{params.values.category}
								</select>
								<div></div>
								{params.touched.category && params.errors.category && (
									<div className="error-message">{params.errors.category}</div>
								)}
							</div>
							<div className="form-input-group">
								<label>Image Url:</label>
								<input
									type="text"
									placeholder="Masukkan link gambar"
									// onChange={onChangeInput}
									value={params.values.image_url}
									onChange={params.handleChange}
									onBlur={params.handleBlur}
									name="image_url"
								/>
								<div></div>
								{params.touched.image_url && params.errors.image_url && (
									<div className="error-message">{params.errors.image_url}</div>
								)}
							</div>
							<div className="button-container">
								<button
									// onClick={onSubmit} 
									className={params.isValid && params.dirty ? 'button-submit' : 'button-disabled'}
									onClick={params.handleSubmit}
									disabled={loading}
									type="button">
									{loading === true ? 'Loading...' : 'Create'}
								</button>
							</div>
						</form>
					);
				}}
			</Formik>
		</div>
	);
}

export default FormAdd;
