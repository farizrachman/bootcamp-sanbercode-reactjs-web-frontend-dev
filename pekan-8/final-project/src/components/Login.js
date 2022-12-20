import axios from 'axios';
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik } from 'formik';
import * as Yup from 'yup';
import Loading from './Loading';
import { GlobalContext } from '../context/GlobalContext';
import { Button, Form, Input } from 'antd';

// const validationSchema = Yup.object({
// 	// email: Yup.string().required('Email wajib diisi').email('Email tidak valid'),
// 	// password: Yup.string().required('Password wajib diisi'),
// 	// required: '${label} wajib isi!',
// 	types: {
// 		// email: '${label} ini bukan email yang valid!',
// 		email: 'ini bukan ${label} yang valid!',
// 		// number: '${label} is not a valid number!',
// 	},
// });

function Login() {
	const { loading, setLoading } = useContext(GlobalContext);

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
			navigate('/');
			setLoading(false);
		} catch (error) {
			alert(error.response.data.info);
			setLoading(false);
		} finally {
			setLoading(false);
		}
	};

	const onFinish = (values) => {
		console.log('Success:', values);
	};
	const onFinishFailed = (errorInfo) => {
		console.log('Failed:', errorInfo);
	};

	const validateMessages = {
		required: '${label} wajib isi!',
		types: {
			// email: '${label} ini bukan email yang valid!',
			email: 'ini bukan ${label} yang valid!',
			// number: '${label} is not a valid number!',
		},
		// number: {
		// 	range: '${label} must be between ${min} and ${max}',
		// },
	};

	return loading ? (
		<Loading />
	) : (
		// <div>
		<div className="w-full max-w-xl mx-auto border-2 border-gray-400 rounded-xl p-10 mt-16 bg-white">
			{/* w-full max-w-lg mx-auto border-2 border-gray-400 rounded-xl p-10 bg-white */}
			{/* <h1 className="text-left text-3xl font-bold mb-6">Login Form</h1> */}
			<h1 className="text-left text-3xl font-bold mb-6">Login Form</h1>
			<Formik
				onSubmit={onSubmit}
				initialValues={initialState}
			// validationSchema={validationSchema} 
			// validateMessages={validateMessages}
			>

				{params => {
					return (
						<Form
							layout="vertical"
							labelCol={{
								span: 10,
							}}
							wrapperCol={{
								span: 25,
							}}
							// onSubmit={onSubmit}
							onSubmit={params.handleSubmit} 
							onFinish={onFinish}
							onFinishFailed={onFinishFailed}
							autoComplete="off"
						// validateMessages={validateMessages}
						>
							<Form.Item
								label="Email"
								// name="email"
								rules={[
									{
										required: true,
										message: 'Email wajib isi!',
										types: {
											email: '${label} ini bukan email yang valid!',
										},
									},
								]}
							>
								<Input
									placeholder="Masukan email"
									name="email"
									value={params.values.email}
									onChange={params.handleChange} />
							</Form.Item>

							<Form.Item
								label="Password"
								// name="password"
								rules={[
									{
										required: true,
										message: 'Password wajib isi!',
									},
								]}
							>
								<Input.Password
									placeholder="Masukan password"
									name="password"
									value={params.values.password}
									onChange={params.handleChange} />
							</Form.Item>

							<Form.Item
								wrapperCol={{
									offset: 8,
									span: 16,
								}}
							>
								{/* <Button
									// type="primary"
									htmlType="button"
									onClick={params.handleSubmit}
									className="flex justify-center mt-6 bg-sky-700 py-2 px-10 rounded-lg text-white font-bold">
									{loading === true ? 'Loading...' : 'Login'}
								</Button> */}
								<button
									className="bg-sky-700 py-2 px-10 rounded-lg text-white font-bold"
									// className={params.isValid && params.dirty ? 'button-submit' : 'button-disabled'}
									onClick={params.handleSubmit}
									disabled={loading}
									type="button"
								>
									{loading === true ? 'Loading...' : 'Login'}
								</button>

							</Form.Item>
						</Form>
					);
				}}
			</Formik>
		</div>
		// </div>
	);
}

export default Login;
