import axios from 'axios';
// import { Formik } from 'formik';
import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import * as Yup from 'yup';
import { GlobalContext } from '../context/GlobalContext';
import Loading from './Loading';
import { Button, Form, Input } from 'antd';

// const validationSchema = Yup.object({
//     email: Yup.string().required('Email Wajib diisi').email('Email tidak valid'),
//     name: Yup.string().required('Nama wajib diisi'),
//     username: Yup.string().required('Username wajib diisi'),
//     password: Yup.string().required('Password wajib diisi'),
//     password_confirmation: Yup.string().required('Konfirmasi password wajib diisi'),
// });

function Register() {
    const { loading, setLoading } = useContext(GlobalContext);

    const [form] = Form.useForm();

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

                <Form
                    layout="vertical"
                    name="basic"
                    labelCol={{
                        span: 10,
                    }}
                    wrapperCol={{
                        span: 25,
                    }}
                    initialValues={{
                        remember: true,
                    }}
                    onSubmit={onSubmit}
                    form={form}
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
                            onChange={onChangeInput}
                            // name="email"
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
                            onChange={onChangeInput}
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
                            onChange={onChangeInput}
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
                            onChange={onChangeInput}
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
                            htmlType="submit"
                            onClick={onSubmit}
                            disabled={loading}
                            className="flex justify-center mt-6 bg-sky-700 py-2 px-10 rounded-lg text-white font-bold">
                            {loading === true ? 'Loading...' : 'Register'}
                        </Button>
                    </Form.Item>
                </Form>

            </div>
        </div>
    );
}

export default Register;
