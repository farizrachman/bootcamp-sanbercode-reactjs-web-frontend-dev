import React, { useState } from "react";
import axios from "axios";

const Form = ({ fetchData }) => {
  const [input, setInput] = useState({
    nama: "",
    harga: 0,
    is_diskon: false,
    harga_diskon: 0,
    stock: "",
    img: "",
  });

  
  const [view, setView] = useState(false);

  // const diskon = () => {
  //   setView(!view);
  //   setInput({ ...input, is_diskon: !input.is_diskon })
  // }

  const handleChange = e => {
    setInput({ ...input, [e.target.name]: e.target.value });
    console.log(setInput);
  }

  const handleSubmit = async () => {
    console.log(input);
    try {
      const response = await axios.post("https://arhandev.xyz/public/api/products", {
        nama: input.nama,
        harga: input.harga,
        harga_diskon: input.harga_diskon,
        is_diskon: input.is_diskon,
        image_url: input.img,
        stock: input.stock,
      });
      console.log(response);
      alert("Data Berhasil di input");
      fetchData();      
    } catch (error) {
      alert("Data Gagal di input, silahkan cobalagi");
    }
  };


  return (
    <div className="form">
      <h2>Membuat Product</h2>
      <div class="product">
        <div class="field">
          <label>Nama: </label>
          <input type="text" onChange={handleChange} placeholder="Masukan nama barang" name="nama" />
        </div>
        <div class="field">
          <label>Harga: </label>
          <input type="text" onChange={handleChange} placeholder="0" name="harga" />
        </div>
        <div class="field">
          <label>Aktifkan Diskon: </label>
          <input type="checkbox" onChange={handleChange} placeholder="0" name="is_diskon" value="1"/>
        </div>
        <div class="field">
          <label>Harga Diskon: </label>
          <input type="number" onChange={handleChange} placeholder="0" name="harga_diskon" />
        </div>
        <div class="field">
          <label>Stock: </label>
          <input type="number" onChange={handleChange} placeholder="0" name="stock" />
        </div>
        <div class="field">
          <label>Image: </label>
          <input type="text" onChange={handleChange} placeholder="Masukan link gambar barang" name="img" />
        </div>
        <div class="button">
          <button onClick={handleSubmit} type="button">Create</button>
        </div>
      </div>
    </div>
  );

}

export default Form;