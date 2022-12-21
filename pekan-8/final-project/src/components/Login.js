import axios from 'axios';
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik } from 'formik';
import * as Yup from 'yup';
import Loading from './Loading';
import { GlobalContext } from '../context/GlobalContext';
import { Button, Form, Input, message, Space, Layout } from 'antd';

const validationSchema = Yup.object({
	email: Yup.string().required('Email wajib diisi').email('Email tidak valid'),
	password: Yup.string().required('Password wajib diisi'),
});

function Login() {
	const { loading, setLoading } = useContext(GlobalContext);
	const { Content } = Layout;

	const initialState = {
		email: '',
		password: '',
	};

	const navigate = useNavigate();

	const onSubmit = async values => {
		setLoading(true);
		try {
			const response = await axios.post('https://arhandev.xyz/public/api/final/login', {
				email: values.email,
				password: values.password,
			});
			localStorage.setItem('token', response.data.data.token);
			localStorage.setItem('username', response.data.data.user.username);
			// message.success("Berhasil login!");
			message.success({
				content: 'Berhasil login!',
				duration: 5,
			});
			navigate('/');
			setLoading(false);
		} catch (error) {
			// message.error('Gagal login, terjadi suatu error');
			message.success({
				content: 'Gagal login, terjadi suatu error!',
				duration: 5,
			});
			// alert(error.response.data.info);
			setLoading(false);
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
							<h1 className="text-left text-3xl font-bold mb-6">Login Form</h1>
							<Formik
								onSubmit={onSubmit}
								initialValues={initialState}
								validationSchema={validationSchema}
							>

								{params => {
									return (
										<form
											onSubmit={params.handleSubmit}
											className="form-input">
											<div className="mb-6">
												<label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"><span className="text-red-500">*</span>Email</label>
												<input
													type="email"
													value={params.values.email}
													onChange={params.handleChange}
													onBlur={params.handleBlur}
													className={
														(params.touched.email && params.errors.email)
															?
															"bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 dark:bg-gray-700 focus:border-red-500 block w-full p-2.5 dark:text-red-500 dark:placeholder-red-500 dark:border-red-500"
															:
															"bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
													}
													name="email"
													placeholder="Masukkan email" />
												<div></div>
												{params.touched.email && params.errors.email && (
													<div className="mt-2 text-sm text-red-600 dark:text-red-500">{params.errors.email}</div>
												)}
											</div>
											<div className="mb-6">
												<label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"><span className="text-red-500">*</span>Password</label>

												<Form.Item
												// label="Password"
												// name="password"
												>
													<Input.Password
														placeholder="Masukan password"
														name="password"
														value={params.values.password}
														onChange={params.handleChange}
														onBlur={params.handleBlur}
													/>
												</Form.Item>
												<div></div>
												{params.touched.password && params.errors.password && (
													<div className="mt-2 text-sm text-red-600 dark:text-red-500">{params.errors.password}</div>
												)}
											</div>
											<div className="flex justify-center mt-12">
												<button
													className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
													// onClick={params.handleSubmit}
													disabled={loading}
													type="submit">
													{loading === true ? 'Loading...' : 'Login'}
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

export default Login;
