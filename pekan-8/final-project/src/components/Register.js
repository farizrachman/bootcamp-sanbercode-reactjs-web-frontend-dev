import axios from 'axios';
import { Formik } from 'formik';
import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { GlobalContext } from '../context/GlobalContext';
import Loading from './Loading';
import { Button, Form, Input, Layout, message } from 'antd';

const validationSchema = Yup.object({
    email: Yup.string().required('Email Wajib diisi').email('Email tidak valid'),
    name: Yup.string().required('Nama wajib diisi'),
    username: Yup.string().required('Username wajib diisi'),
    password: Yup.string().required('Password wajib diisi'),
    password_confirmation: Yup.string().required('Konfirmasi password wajib diisi'),
});

function Register() {
    const { loading, setLoading } = useContext(GlobalContext);

    const [form] = Form.useForm();
    const { Content } = Layout;

    const initialState = {
        email: '',
        name: '',
        username: '',
        password: '',
        password_confirmation: '',
    };

    const [input, setInput] = useState({
        email: '',
        name: '',
        username: '',
        password: '',
        password_confirmation: '',
    });

    const onChangeInput = event => {
        setInput({ ...input, [event.target.name]: event.target.value });
    };

    const navigate = useNavigate();

    const onSubmit = async values => {
        setLoading(true);
        try {
            const response = await axios.post('https://arhandev.xyz/public/api/final/register', {
                email: values.email,
                name: values.name,
                username: values.username,
                password: values.password,
                password_confirmation: values.password_confirmation,
            });
            message.success({
                content: 'Registrasi akun berhasil!',
                duration: 5,
            });
            navigate('/login');
            setLoading(false);
        } catch (error) {
            message.success({
                content: 'Gagal registrasi, terjadi suatu error!',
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
                        <div className="w-full max-w-lg mx-auto border-2 border-gray-400 rounded-xl p-10 bg-white">
                            <h1 className="text-left text-3xl font-bold mb-6">Register Form</h1>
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
                                                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"><span className="text-red-500">*</span>Name</label>
                                                <input
                                                    type="text"
                                                    // onChange={onChangeInput}
                                                    value={params.values.name}
                                                    onChange={params.handleChange}
                                                    onBlur={params.handleBlur}
                                                    className={
                                                        (params.touched.name && params.errors.name)
                                                            ?
                                                            "bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 dark:bg-gray-700 focus:border-red-500 block w-full p-2.5 dark:text-red-500 dark:placeholder-red-500 dark:border-red-500"
                                                            :
                                                            "bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                                    }
                                                    name="name"
                                                    placeholder="Masukkan name" />
                                                <div></div>
                                                {params.touched.name && params.errors.name && (
                                                    <div className="mt-2 text-sm text-red-600 dark:text-red-500">{params.errors.name}</div>
                                                )}
                                            </div>
                                            <div className="mb-6">
                                                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"><span className="text-red-500">*</span>Email</label>
                                                <input
                                                    type="text"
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
                                                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"><span className="text-red-500">*</span>Name</label>
                                                <input
                                                    type="text"
                                                    value={params.values.username}
                                                    onChange={params.handleChange}
                                                    onBlur={params.handleBlur}
                                                    className={
                                                        (params.touched.username && params.errors.username)
                                                            ?
                                                            "bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 dark:bg-gray-700 focus:border-red-500 block w-full p-2.5 dark:text-red-500 dark:placeholder-red-500 dark:border-red-500"
                                                            :
                                                            "bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                                    }
                                                    name="username"
                                                    placeholder="Masukkan username" />
                                                <div></div>
                                                {params.touched.username && params.errors.username && (
                                                    <div className="mt-2 text-sm text-red-600 dark:text-red-500">{params.errors.username}</div>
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
                                            <div className="mb-6">
                                                <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"><span className="text-red-500">*</span>Konfirmasi Password</label>
                                                <Form.Item
                                                // label="Password"
                                                // name="password_confirmation"
                                                >
                                                    <Input.Password
                                                        placeholder="Masukan konfirmasi password"
                                                        name="password_confirmation"
                                                        value={params.values.password_confirmation}
                                                        onChange={params.handleChange}
                                                        onBlur={params.handleBlur}
                                                    />
                                                </Form.Item>
                                                <div></div>
                                                {params.touched.password_confirmation && params.errors.password_confirmation && (
                                                    <div className="mt-2 text-sm text-red-600 dark:text-red-500">{params.errors.password_confirmation}</div>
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
        </Layout >
    );
}

export default Register;
