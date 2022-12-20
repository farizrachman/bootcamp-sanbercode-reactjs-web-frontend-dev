import axios from 'axios';
import { Formik } from 'formik';
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { GlobalContext } from '../context/GlobalContext';
import Loading from './Loading';
import { Button, Checkbox, Form, Input } from 'antd';

const validationSchema = Yup.object({
    email: Yup.string().required('Email Wajib diisi').email('Email tidak valid'),
    name: Yup.string().required('Nama wajib diisi'),
    username: Yup.string().required('Username wajib diisi'),
    password: Yup.string().required('Password wajib diisi'),
    password_confirmation: Yup.string().required('Konfirmasi password wajib diisi'),
});

function Register() {
    const { loading, setLoading } = useContext(GlobalContext);

    const initialState = {
        email: '',
        name: '',
        username: '',
        password: '',
        password_confirmation: '',
    };

    const navigate = useNavigate();

    const onFinish = (values) => {
        console.log('Success:', values);
    };
    const onFinishFailed = (errorInfo) => {
        console.log('Failed:', errorInfo);
    };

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
            alert('Registrasi akun berhasil');
            navigate('/login');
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
        <div className="mt-10">
            <div className="w-full max-w-lg mx-auto border-2 border-gray-400 rounded-xl p-10 bg-white">
                <h1 className="text-3xl font-bold mb-4">Register Form</h1>

                <Formik onSubmit={onSubmit} initialValues={initialState} validationSchema={validationSchema}>
                    {params => {
                        return (
                            <Form
                                layout="vertical"
                                name="basic"
                                labelCol={{
                                    span: 8,
                                }}
                                wrapperCol={{
                                    span: 16,
                                }}
                                initialValues={{
                                    remember: true,
                                }}
                                onSubmit={params.handleSubmit}
                                onFinish={onFinish}
                                onFinishFailed={onFinishFailed}
                                autoComplete="off"
                            >
                                <Form.Item
                                    label="Email"
                                    name="email"
                                    rules={[
                                        {
                                            required: true,
                                            message: 'Email wajib diisi!',
                                        },
                                    ]}
                                >
                                    <Input
                                        placeholder="Masukkan email"
                                        onChange={params.handleChange}
                                        // value={params.values.email}
                                        value=""
                                        // onBlur={params.handleBlur}
                                        name="email"
                                    />
                                </Form.Item>

                                <Form.Item
                                    label="Username"
                                    name="username"
                                    rules={[
                                        {
                                            required: true,
                                            message: 'Username wajib diisi!',
                                        },
                                    ]}
                                >
                                    <Input
                                        placeholder="Masukkan username"
                                        onChange={params.handleChange}
                                        value={params.values.username}
                                        // onBlur={params.handleBlur}
                                        name="username"
                                    />
                                </Form.Item>

                                <Form.Item
                                    label="Password"
                                    name="password"
                                    rules={[
                                        {
                                            required: true,
                                            message: 'Password wajib diisi!',
                                        },
                                    ]}
                                >
                                    <Input.Password
                                        placeholder="Masukkan password"
                                        onChange={params.handleChange}
                                        // onBlur={params.handleBlur}
                                        value={params.values.password}
                                        name="password"
                                    />
                                </Form.Item>

                                <Form.Item
                                    label="Konfirmasi Password"
                                    name="password_confirmation"
                                    rules={[
                                        {
                                            required: true,
                                            message: 'Password wajib diisi!',
                                        },
                                    ]}
                                >
                                    <Input.Password
                                        placeholder="Masukkan konfirmasi password"
                                        onChange={params.handleChange}
                                        // onBlur={params.handleBlur}
                                        value={params.values.password_confirmation}
                                        name="password_confirmation"
                                    />
                                </Form.Item>

                                <Form.Item
                                    wrapperCol={{
                                        offset: 8,
                                        span: 16,
                                    }}
                                >
                                    <Button
                                        type="primary"
                                        htmlType="button"
                                        onClick={params.handleSubmit}
                                        className="flex justify-center mt-6 bg-sky-700 py-2 px-10 rounded-lg text-white font-bold">
                                        {loading === true ? 'Loading...' : 'Register'}
                                    </Button>
                                </Form.Item>
                            </Form>
                            // <form onSubmit={params.handleSubmit} className="mx-8 flex flex-col gap-4 my-8 items-center">
                            //     <div className="w-full grid grid-cols-3 text-lg">
                            //         <label>Email:</label>
                            //         <input
                            //             type="text"
                            //             placeholder="Masukkan email"
                            //             onChange={params.handleChange}
                            //             value={params.values.email}
                            //             onBlur={params.handleBlur}
                            //             name="email"
                            //             className="col-span-2 border-black border-2 rounded-md pl-2"
                            //         />
                            //         <div></div>
                            //         <div>{params.touched.email && params.errors.email}</div>
                            //     </div>
                            //     <div className="w-full grid grid-cols-3 text-lg">
                            //         <label>Name:</label>
                            //         <input
                            //             type="text"
                            //             placeholder="Masukkan nama"
                            //             onChange={params.handleChange}
                            //             value={params.values.name}
                            //             onBlur={params.handleBlur}
                            //             name="name"
                            //             className="col-span-2 border-black border-2 rounded-md pl-2"
                            //         />
                            //         <div></div>
                            //         <div>{params.touched.name && params.errors.name}</div>
                            //     </div>
                            //     <div className="w-full grid grid-cols-3 text-lg">
                            //         <label>Username:</label>
                            //         <input
                            //             type="text"
                            //             placeholder="Masukkan username"
                            //             onChange={params.handleChange}
                            //             value={params.values.username}
                            //             onBlur={params.handleBlur}
                            //             name="username"
                            //             className="col-span-2 border-black border-2 rounded-md pl-2"
                            //         />
                            //         <div></div>
                            //         <div>{params.touched.username && params.errors.username}</div>
                            //     </div>
                            //     <div className="w-full grid grid-cols-3 text-lg">
                            //         <label>Password:</label>
                            //         <input
                            //             type="password"
                            //             placeholder="Masukkan password"
                            //             name="password"
                            //             onChange={params.handleChange}
                            //             onBlur={params.handleBlur}
                            //             value={params.values.password}
                            //             className="col-span-2 border-black border-2 rounded-md pl-2"
                            //         />
                            //         <div></div>
                            //         <div>{params.touched.password && params.errors.password}</div>
                            //     </div>
                            //     <div className="w-full grid grid-cols-3 text-lg">
                            //         <label>Konfirmasi Password:</label>
                            //         <input
                            //             type="password"
                            //             placeholder="Masukkan konfirmasi password"
                            //             name="password_confirmation"
                            //             onChange={params.handleChange}
                            //             onBlur={params.handleBlur}
                            //             value={params.values.password_confirmation}
                            //             className="col-span-2 border-black border-2 rounded-md pl-2"
                            //         />
                            //         <div></div>
                            //         <div>{params.touched.password_confirmation && params.errors.password_confirmation}</div>
                            //     </div>
                            //     <div className="button-container">
                            //         <button
                            //             type="button"
                            //             onClick={params.handleSubmit}
                            //             disabled={loading}
                            //         >
                            //             {loading === true ? 'Loading' : 'Register'}
                            //         </button>
                            //     </div>
                            // </form>
                        );
                    }}
                </Formik>
            </div>
        </div>
    );
}

export default Register;
