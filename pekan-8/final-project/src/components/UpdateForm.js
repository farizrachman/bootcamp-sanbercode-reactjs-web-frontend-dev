import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { GlobalContext } from '../context/GlobalContext';
import { useNavigate, useParams } from 'react-router-dom';
import { Formik } from 'formik';
import * as Yup from 'yup';
import Loading from './Loading';

const validationSchema = Yup.object({
  nama: Yup.string().required('Nama barang wajib diisi'),
  // harga: Yup.string().required('Harga wajib diisi'),
  harga: Yup.number().typeError('Harga harus berupa angka').required('harga wajib diisi'),
  stock: Yup.number().typeError('Stock harus berupa angka').required('Stock barang wajib diisi'),
  image_url: Yup.string().required('Gambar wajib diisi').url(),
});

function UpdateForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hasPromo, setHasPromo] = useState(false);
  const { edit, setEdit, fetchProducts, loading, setLoading } = useContext(GlobalContext);
  const [loadingAll, setLoadingAll] = useState(false);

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
    image_url: "",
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
        image_url: input.image_url,
        stock: input.stock,
      });
      alert("Data Berhasil di update");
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
      // console.log(error);
      alert("Data Gagal di input, silahkan cobalagi");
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
      const response = await axios.get(`http://arhandev.xyz/public/api/products/${id}`);
      if (response.data.data.is_diskon === 1) {
        setHasPromo(true);
      }
      setInput({
        nama: response.data.data.nama,
        harga: response.data.data.harga,
        harga_diskon: response.data.data.harga_diskon,
        is_diskon: response.data.data.is_diskon,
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
    <div className="form">
      <h2 style={{ textAlign: 'center' }}>Mengupdate Product</h2>
      <Formik onSubmit={onUpdate} initialValues={initialState} validationSchema={validationSchema}>
        {params => {
          return (
            <form className="form-input">
              <div className="form-input-group">
                <label>Nama:</label>
                <input
                  type="text"
                  value={input.nama}
                  // onChange={onChangeInput} 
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
                  value={input.harga}
                  placeholder="Masukkan konten"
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
                  type="checkbox"
                  checked={hasPromo}
                  value={input.is_diskon}
                  onChange={onChangeCheckBox}
                  name="is_diskon"
                />
              </div>
              {hasPromo && (
                <div className="form-input-group">
                  <label>Harga Diskon:</label>
                  <input
                    type="number"
                    value={input.harga_diskon}
                    placeholder="Masukkan harga diskon"
                    onChange={onChangeInput}
                    name="harga_diskon" />
                </div>
              )}
              <div className="form-input-group">
                <label>Stock:</label>
                <input
                  type="number"
                  value={input.stock}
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
                <label>Image Url:</label>
                <input
                  type="text"
                  value={input.image_url}
                  placeholder="Masukkan link gambar"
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
                  onClick={params.onUpdate}
                  className={params.isValid && params.dirty ? 'button-submit' : 'button-disabled'}
									disabled={loading}
                  type="button">
                  {loading === true ? 'Loading...' : 'Update'}
                </button>
              </div>
            </form>
          );
        }}
      </Formik>
    </div>
  )
}

export default UpdateForm;