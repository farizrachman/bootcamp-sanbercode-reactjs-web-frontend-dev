import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { GlobalContext } from '../context/GlobalContext';

function UpdateForm() {
  const [hasPromo, setHasPromo] = useState(false);
  const { edit, setEdit, fetchProducts, loading, setLoading } = useContext(GlobalContext);
  const [input, setInput] = useState({
    nama: "",
    harga: 0,
    is_diskon: false,
    harga_diskon: 0,
    stock: "",
    image_url: "",
  });

  const onChangeInput = e => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    console.log(edit);
    if(edit.is_diskon == 1){
      setHasPromo(true);
    }
    setInput({
      nama: edit.nama,
      harga: edit.harga,
      is_diskon: edit.is_diskon,
      harga_diskon: edit.harga_diskon,
      stock: edit.stock,
      image_url: edit.image_url,
    });
  }, [edit]);

  const onUpdate = async () => {
    console.log(input);
    setLoading(true);
    try {
      const response = await axios.put(`http://arhandev.xyz/public/api/products/${edit.id}`, {
        nama: input.nama,
        harga: input.harga,
        harga_diskon: input.harga_diskon,
        is_diskon: input.is_diskon,
        image_url: input.image_url,
        stock: input.stock,
      });
      // console.log(response);
      alert("Data Berhasil di update");
      fetchProducts();
      setInput({
        nama: "",
        harga: 0,
        is_diskon: false,
        harga_diskon: 0,
        stock: "",
        image_url: "",
      })
      setEdit(false);
      // fetchData();
    } catch (error) {
      setLoading(false);
      console.log(error);
      alert("Data Gagal di input, silahkan cobalagi");
    } finally {
      setLoading(false);
    }
  };

  const onChangeCheckBox = (e) => {
    setHasPromo(e.target.checked);
  };


  return (
    <div className="form">
      <h2 style={{ textAlign: 'center' }}>Membuat Product</h2>
      <form className="form-input">
        <div className="form-input-group">
          <label>Nama:</label>
          <input type="text" value={input.nama} onChange={onChangeInput} name="nama" placeholder="Masukkan nama barang" />
        </div>
        <div className="form-input-group">
          <label>Harga:</label>
          <input
            type="number"
            value={input.harga}
            placeholder="Masukkan konten"
            onChange={onChangeInput}
            name="harga"
          />
        </div>
        <div className="form-input-group">
          <label>Aktifkan Diskon:</label>
          <input type="checkbox" checked={hasPromo} value={input.is_diskon} onChange={onChangeCheckBox} />
        </div>
        {hasPromo && (
          <div className="form-input-group">
            <label>Harga Diskon:</label>
            <input type="number" value={input.harga_diskon} placeholder="Masukkan harga diskon" onChange={onChangeInput} name="harga_diskon" />
          </div>
        )}
        <div className="form-input-group">
          <label>Stock:</label>
          <input
            type="number"
            value={input.stock}
            onChange={onChangeInput}
            name="stock"
          />
        </div>
        <div className="form-input-group">
          <label>Image Url:</label>
          <input
            type="text"
            value={input.image_url}
            placeholder="Masukkan link gambar"
            onChange={onChangeInput}
            name="image_url"
          />
        </div>
        <div className="button-container">
          <button onClick={onUpdate} disabled={loading} type="button">
            {loading === true ? 'Loading...' : 'Update'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default UpdateForm;