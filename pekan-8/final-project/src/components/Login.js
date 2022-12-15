import axios from 'axios';
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik } from 'formik';
import * as Yup from 'yup';
import Loading from './Loading';
import { GlobalContext } from '../context/GlobalContext';

const validationSchema = Yup.object({
	email: Yup.string().required('Email wajib diisi').email('Email tidak valid'),
	password: Yup.string().required('Password wajib diisi'),
});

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
	return loading ? (
		<Loading />
	) : (
		<div>
			<div className="max-w-xl mx-auto border border-green-600 rounded-xl p-8 mt-16">
				<h1 className="text-center mb-6 text-2xl font-bold">Login Form</h1>
				<Formik onSubmit={onSubmit} initialValues={initialState} validationSchema={validationSchema}>
					{params => {
						return (
							<form className="text-lg flex flex-col gap-2 items-center">
								<div className="w-full grid grid-cols-3">
									<label>Email:</label>
									<input
										className="col-span-2 border rounded-lg border-gray-400 py-0.5 px-2"
										onChange={params.handleChange}
										value={params.values.email}
										onBlur={params.handleBlur}
										type="text"
										name="email"
									/>
									<div></div>
									{params.touched.email && params.errors.email && (
										<div className="error-message">{params.errors.email}</div>
									)}
								</div>
								<div className="w-full grid grid-cols-3">
									<label>Password:</label>
									<input
										className="col-span-2 border rounded-lg border-gray-400 py-0.5 px-2"
										type="password"
										onChange={params.handleChange}
										value={params.values.password}
										onBlur={params.handleBlur}
										name="password"
									/>
									<div></div>
									{params.touched.password && params.errors.password && (
										<div className="error-message">{params.errors.password}</div>
									)}
								</div>
								<button
									// className="py-2 px-6 bg-green-600 rounded-lg text-white font-bold"
									className={params.isValid && params.dirty ? 'button-submit' : 'button-disabled'}
									onClick={params.handleSubmit}
									disabled={loading}
									type="button"
								>
									{loading === true ? 'Loading...' : 'Login'}
								</button>
							</form>
						);
					}}
				</Formik>
			</div>
		</div>
	);
}

export default Login;
