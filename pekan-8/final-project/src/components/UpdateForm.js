import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { GlobalContext } from '../context/GlobalContext';
import { useNavigate, useParams } from 'react-router-dom';
import { Formik } from 'formik';
import * as Yup from 'yup';
import Loading from './Loading';
import { Button, Form, Input, message, Space, Layout } from 'antd';

const validationSchema = Yup.object({
  nama: Yup.string().required('Nama barang wajib diisi'),
  harga: Yup.number().min(1000, 'Minimal harga adalah 1000').typeError('Harga harus berupa angka').required('harga wajib diisi'),
  stock: Yup.number().min(1, 'Minimal stock adalah 1').typeError('Stock harus berupa angka').required('Stock barang wajib diisi'),
  category: Yup.string().required('Kategori barang wajib diisi').nullable(),
  image_url: Yup.string().required('Gambar wajib diisi').url(),
});

function UpdateForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hasPromo, setHasPromo] = useState(false);
  const { edit, setEdit, fetchProducts, loading, setLoading } = useContext(GlobalContext);
  const [loadingAll, setLoadingAll] = useState(false);
  const { Content } = Layout;
  const [form] = Form.useForm();

  const initialState = {
    nama: '',
    harga: 0,
    is_diskon: false,
    harga_diskon: 0,
    stock: 0,
    image_url: '',
    description: '',
    category: '',
  };

  const [input, setInput] = useState({
    nama: '',
    harga: 0,
    is_diskon: false,
    harga_diskon: 0,
    stock: 0,
    description: '',
    category: '',
    image_url: '',
  });

  const onChangeInput = e => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  // useEffect(() => {
  //   if(edit.is_diskon == 1){
  //     setHasPromo(true);
  //   }
  //   // fetchProducts();
  //   setInput({
  //     nama: edit.nama,
  //     harga: edit.harga,
  //     is_diskon: edit.is_diskon,
  //     harga_diskon: edit.harga_diskon,
  //     stock: edit.stock,
  //     image_url: edit.image_url,
  //   });
  // }, [edit]);

  useEffect(() => {
    fetchProductDetail();
  }, []);

  const onUpdate = async () => {
    setLoading(true);
    try {
      // const response = await axios.put(`http://arhandev.xyz/public/api/products/${edit.id}`, {
      const response = await axios.put(`https://arhandev.xyz/public/api/final/products/${id}`, {
        nama: input.nama,
        harga: input.harga,
        harga_diskon: input.harga_diskon,
        is_diskon: input.is_diskon,
        stock: input.stock,
        image_url: input.image_url,
        description: input.description,
        category: input.category,
      });
      message.success({
        content: 'Data product berhasil di update!',
        duration: 5,
      });
      navigate('/setting');

      // setInput({
      //   nama: "",
      //   harga: 0,
      //   is_diskon: false,
      //   harga_diskon: 0,
      //   stock: 0,
      //   image_url: "",
      // })

      // setEdit(false);
      // fetchData();
    } catch (error) {
      setLoading(false);
      message.success({
        content: 'Data product gagal diupdate, silahkan cobalagi, terjadi suatu error!',
        duration: 5,
      });
      // alert("Data Gagal di input, silahkan cobalagi");
    } finally {
      setLoading(false);
    }
  };

  const onChangeCheckBox = (e) => {
    setHasPromo(e.target.checked);
    // if (e.target.checked) {
    // 	setInput({ ...input, is_diskon: 1 });
    // } else {
    // 	setInput({ ...input, is_diskon: 0 });
    // }
  };

  const fetchProductDetail = async () => {
    setLoadingAll(true);
    try {
      // const response = await axios.get(`http://arhandev.xyz/public/api/products/${id}`);
      const response = await axios.get(`https://arhandev.xyz/public/api/final/products/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      if (response.data.data.is_diskon === 1) {
        setHasPromo(true);
      }
      setInput({
        nama: response.data.data.nama,
        harga: response.data.data.harga,
        harga_diskon: response.data.data.harga_diskon,
        is_diskon: response.data.data.is_diskon,
        description: response.data.data.description,
        category: response.data.data.category,
        image_url: response.data.data.image_url,
        stock: response.data.data.stock,
      });
    } catch (error) {
      console.log(error);
      alert(error.response.data.info);
    } finally {
      setLoadingAll(false);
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
              <h1 className="text-left text-3xl font-bold mb-6">Edit Product Form</h1>

              <Formik onSubmit={onUpdate} initialValues={initialState} validationSchema={validationSchema}>
                {params => {
                  return (
                    <form
                      onSubmit={params.handleSubmit}
                      className="form-input">
                      <div className="mb-6">
                        <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"><span className="text-red-500">*</span>Nama:</label>
                        <input
                          type="text"
                          value={input.nama}
                          // onChange={onChangeInput} 
                          onChange={onChangeInput}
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
                          value={input.harga}
                          placeholder="Masukkan konten"
                          onChange={onChangeInput}
                          onBlur={params.handleBlur}
                          className={
                            (params.touched.nama && params.errors.nama)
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
                        <input
                          type="checkbox"
                          checked={hasPromo}
                          value={input.is_diskon}
                          onChange={onChangeCheckBox}
                          className="w-5 h-4 text-blue-600 bg-gray-100 rounded border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                          name="is_diskon"
                        />
                      </div>
                      {hasPromo && (
                        <div className="mb-6">
                          <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"><span className="text-red-500">*</span>Harga Diskon:</label>
                          <input
                            type="number"
                            value={input.harga_diskon}
                            placeholder="Masukkan harga diskon"
                            // onChange={onChangeInput}
                            onChange={onChangeInput}
                            onBlur={params.handleBlur}
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                            name="harga_diskon" />
                        </div>
                      )}
                      <div className="mb-6">
                        <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"><span className="text-red-500">*</span>Stock:</label>
                        <input
                          type="number"
                          value={input.stock}
                          onChange={onChangeInput}
                          onBlur={params.handleBlur}
                          className={
                            (params.touched.nama && params.errors.nama)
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
                          placeholder="Masukan description barang"
                          value={input.description}
                          onChange={onChangeInput}
                          onBlur={params.handleBlur}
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

                        >
                          {/* <option value="" selected disabled>Pilih Kategori</option> */}
                          <option value=""
                            // selected 
                            disabled>
                            Pilih Kategori
                          </option>
                          {/* <option
                            value={input.category}
                            selected={input.category ? true : false}>
                            {input.category}
                          </option> */}
                          <option
                            selected={("teknologi" == input.category) ? 'selected' : ''}
                            onChange={onChangeInput}
                            onBlur={params.handleBlur}
                            value="teknologi">Teknologi</option>
                          <option
                            selected={("makanan" == input.category) ? 'selected' : ''}
                            onChange={onChangeInput}
                            onBlur={params.handleBlur}
                            value="makanan">Makanan</option>
                          <option
                            selected={("minuman" == input.category) ? 'selected' : ''}
                            onChange={onChangeInput}
                            onBlur={params.handleBlur}
                            value="minuman">Minuman</option>
                          <option
                            selected={("lainnya" == input.category) ? 'selected' : ''}
                            onChange={onChangeInput}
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
                          value={input.image_url}
                          placeholder="Masukkan link gambar"
                          onChange={onChangeInput}
                          onBlur={params.handleBlur}
                          className={
                            (params.touched.nama && params.errors.nama)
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
                          // onClick={params.onUpdate}
                          // className={params.isValid && params.dirty ? 'button-submit' : 'button-disabled'}
                          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                          disabled={loading}
                          // type="button"
                          type="submit"
                        >
                          {loading === true ? 'Loading...' : 'Update'}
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
  )
}

export default UpdateForm;