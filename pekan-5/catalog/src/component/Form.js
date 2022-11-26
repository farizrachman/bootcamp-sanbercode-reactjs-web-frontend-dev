import axios from "axios";
import React, { useState } from "react";

const Form = ({ fetchData }) => {
  const [view, setView] = useState(false);
  // const [show, setShow] = useState(false);
  const [input, setInput] = useState({
    nama: "",
    harga: 0,
    is_diskon: 0,
    harga_diskon: 0,
    stock: "",
    img: "",
  });

  const handleChange = e => {
    setInput({ ...input, [e.target.nama]: e.target.value });
    console.log(setInput);
  }

  const handleSubmit = async () => {
    try {
      const response = await axios.post("https://arhandev.xyz/public/api/products", {
        image_url: input.img,
        nama: input.nama,
        harga: input.harga,
        is_diskon: input.is_diskon,
        harga_diskon: input.harga_diskon,
        stock: input.stock,
      });
      alert("Data Berhasil diinput");
      fetchData();
      console.log(response);
    } catch (error) {
      alert("Data Gagal diinput, silahkan cobalagi");
    }
  };

  // const diskonAktif = () => {
  //   setShow(!show);
  //   setInput({ ...input, is_diskon: !input.is_diskon })
  // }

  return (
    <div className="form">
      <h2>Membuat Product</h2>
      <form class="product">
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
          <button onClick={handleSubmit} type="submit">Create</button>
        </div>
      </form>
    </div>
  );

}

export default Form;