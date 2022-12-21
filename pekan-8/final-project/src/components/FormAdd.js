import axios from 'axios';
import React, { useContext, useState } from 'react';
import { GlobalContext } from '../context/GlobalContext';
import { useNavigate } from 'react-router-dom';
import { Formik } from 'formik';
import * as Yup from 'yup';
import Loading from './Loading';
import { Layout, message } from 'antd';
import Input from 'antd/lib/input/Input';

const validationSchema = Yup.object({
	nama: Yup.string().required('Nama barang wajib diisi'),
	harga: Yup.number().min(1000, 'Minimal harga adalah 1000').typeError('Harga harus berupa angka').required('harga wajib diisi'),
	stock: Yup.number().min(1, 'Minimal stock adalah 1').typeError('Stock harus berupa angka').required('Stock barang wajib diisi'),
	category: Yup.string().required('Kategori barang wajib diisi').nullable(),
	image_url: Yup.string().required('Gambar wajib diisi').url(),
});

function FormAdd() {
	const { loading, setLoading } = useContext(GlobalContext);
	const [hasPromo, setHasPromo] = useState(false);
	const { Content } = Layout;

	const navigate = useNavigate();

	const initialState = {
		nama: '',
		harga: 0,
		is_diskon: 0,
		harga_diskon: 0,
		stock: 0,
		description: '',
		category: '',
		image_url: '',
	};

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
				description: values.description,
				category: values.category,
			},
				{ headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
			);
			// console.log(response.data.data);
			message.success({
				content: 'Berhasil membuat Product!',
				duration: 5,
			});
			navigate('/setting');
		} catch (error) {
			console.log(error);
			message.success({
				content: 'Gagal membuat product, terjadi suatu error!',
				duration: 5,
			});
			alert(error.response.data.info);
			// setLoading(false);
		} finally {
			setLoading(false);
		}

	};

	return loading ? (
		<Loading />
	) : (
		<Layout className="layout">
			<Content
				style={{
					backgroundColor: '#F3FAFF',
					padding: '0 50px',
				}}
			>
				<div className="my-12 w-10/12 mx-auto">
					<div className="flex justify-between">
						<div className="w-full max-w-xl mx-auto border-2 border-gray-400 rounded-xl p-10 mt-16 bg-white">
							<h1 className="text-left text-3xl font-bold mb-6">Create Product Form</h1>

							<Formik onSubmit={onSubmit} initialValues={initialState} validationSchema={validationSchema}>
								{params => {
									return (
										<form
											onSubmit={params.handleSubmit}
											className="form-input">
											<div className="mb-6">
												<label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"><span className="text-red-500">*</span>Nama:</label>
												<input
													type="text"
													// onChange={onChangeInput}
													value={params.values.nama}
													onChange={params.handleChange}
													onBlur={params.handleBlur}
													className={
														(params.touched.nama && params.errors.nama)
															?
															"bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 dark:bg-gray-700 focus:border-red-500 block w-full p-2.5 dark:text-red-500 dark:placeholder-red-500 dark:border-red-500"
															:
															"bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
													}
													name="nama"
													placeholder="Masukkan nama barang" />
												<div></div>
												{params.touched.nama && params.errors.nama && (
													<div className="mt-2 text-sm text-red-600 dark:text-red-500">{params.errors.nama}</div>
												)}
											</div>
											<div className="mb-6">
												<label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"><span className="text-red-500">*</span>Harga:</label>
												<input
													type="number"
													placeholder="0"
													// onChange={onChangeInput}
													// value={params.values.harga}
													onChange={params.handleChange}
													onBlur={params.handleBlur}
													className={
														(params.touched.harga && params.errors.harga)
															?
															"bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 dark:bg-gray-700 focus:border-red-500 block w-full p-2.5 dark:text-red-500 dark:placeholder-red-500 dark:border-red-500"
															:
															"bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
													}
													name="harga"
												/>
												<div></div>
												{params.touched.harga && params.errors.harga && (
													<div className="mt-2 text-sm text-red-600 dark:text-red-500">{params.errors.harga}</div>
												)}
											</div>
											<div className="mb-6">
												<label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Aktifkan Diskon:</label>
												<Input
													type="checkbox"
													checked={hasPromo}
													// checked={params.values.is_diskon}
													// onChange={onChangeInput}
													onChange={e => {
														if (e.target.checked) {
															setHasPromo(true);
															params.setFieldValue('is_diskon', 1);
														} else {
															setHasPromo(false);
															params.setFieldValue('is_diskon', 0);
														}
													}}
													// onChange={params.handleChange}
													onBlur={params.handleBlur}

													className="w-5 h-4 text-blue-600 bg-gray-100 rounded border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
													name="is_diskon"
												// value="1"
												/>
												<span> </span>
											</div>
											{hasPromo && (
												<div className="mb-6">
													<label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Harga Diskon:</label>
													<input
														type="number"
														placeholder="0"
														// onChange={onChangeInput}
														onChange={params.handleChange}
														onBlur={params.handleBlur}
														className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
														name="harga_diskon" />
												</div>
											)}
											<div className="mb-6">
												<label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"><span className="text-red-500">*</span>Stock:</label>
												<input
													type="number"
													placeholder="0"
													// onChange={onChangeInput}
													// value={params.values.stock}
													onChange={params.handleChange}
													onBlur={params.handleBlur}
													className={
														(params.touched.stock && params.errors.stock)
															?
															"bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 dark:bg-gray-700 focus:border-red-500 block w-full p-2.5 dark:text-red-500 dark:placeholder-red-500 dark:border-red-500"
															:
															"bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
													}
													name="stock"
												/>
												<div></div>
												{params.touched.stock && params.errors.stock && (
													<div className="mt-2 text-sm text-red-600 dark:text-red-500">{params.errors.stock}</div>
												)}
											</div>
											<div className="mb-6">
												<label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Deskripsi:</label>
												<textarea
													name="description"
													rows="3"
													// className="mt-1 block w-full rounded-md bg-gray-50 border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
													className={
														(params.touched.description && params.errors.description)
															?
															"bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 dark:bg-gray-700 focus:border-red-500 block w-full p-2.5 dark:text-red-500 dark:placeholder-red-500 dark:border-red-500"
															:
															"bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
													}
													onChange={params.handleChange}
													onBlur={params.handleBlur}
													placeholder="Masukan description barang"
												>
												</textarea>
											</div>
											<div className="mb-6">
												<label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"><span className="text-red-500">*</span>Kategori Barang:</label>
												<select name="category"
													className={
														(params.touched.category && params.errors.category)
															?
															"bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 dark:bg-gray-700 focus:border-red-500 block w-full p-2.5 dark:text-red-500 dark:placeholder-red-500 dark:border-red-500"
															:
															"bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
													}
													onChange={params.handleChange}
													onBlur={params.handleBlur}
												// value={params.values.category}
												>
													<option
														onChange={params.handleChange}
														onBlur={params.handleBlur}
														value="{params.values.category}" selected disabled>Pilih Kategori</option>
													<option
														onChange={params.handleChange}
														onBlur={params.handleBlur}
														value="teknologi">Teknologi</option>
													<option
														onChange={params.handleChange}
														onBlur={params.handleBlur}
														value="makanan">Makanan</option>
													<option
														onChange={params.handleChange}
														onBlur={params.handleBlur}
														value="minuman">Minuman</option>
													<option
														onChange={params.handleChange}
														onBlur={params.handleBlur}
														value="lainnya">Lainnya</option>
												</select>
												<div></div>
												{params.touched.category && params.errors.category && (
													<div className="mt-2 text-sm text-red-600 dark:text-red-500">{params.errors.category}</div>
												)}
											</div>
											<div className="mb-6">
												<label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"><span className="text-red-500">*</span>Image Url:</label>
												<input
													type="text"
													placeholder="Masukkan link gambar"
													// onChange={onChangeInput}
													value={params.values.image_url}
													onChange={params.handleChange}
													onBlur={params.handleBlur}
													className={
														(params.touched.image_url && params.errors.image_url)
															?
															"bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 dark:bg-gray-700 focus:border-red-500 block w-full p-2.5 dark:text-red-500 dark:placeholder-red-500 dark:border-red-500"
															:
															"bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
													}
													name="image_url"
												/>
												<div></div>
												{params.touched.image_url && params.errors.image_url && (
													<div className="mt-2 text-sm text-red-600 dark:text-red-500">{params.errors.image_url}</div>
												)}
											</div>
											<div className="flex justify-center mt-12">
												<button
													className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
													// onClick={params.handleSubmit}
													disabled={loading}
													type="submit">
													{loading === true ? 'Loading...' : 'Create'}
												</button>
											</div>
										</form>
									);
								}}
							</Formik>
						</div>
					</div>
				</div>
			</Content>
		</Layout>
	);
}

export default FormAdd;
