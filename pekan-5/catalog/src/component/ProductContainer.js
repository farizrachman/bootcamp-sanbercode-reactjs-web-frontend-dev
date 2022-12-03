import React, { useEffect, useState } from "react";
import Product from "./Product";
import axios from "axios";

function ProductContainer() {

    const [data, setData] = useState([""]);
  
  const fetchData = async () => {
    try {
      const response = await axios.get("https://arhandev.xyz/public/api/products");
      setData(response.data.data);
    } catch (error) {
      console.log("Gagal mendapatkan data");
    }
    
  };
  
  useEffect(() => {
    fetchData();
  }, [])

    return (
        <div>
            <h1> Catalog Product </h1>
            <div className="product">
            {data.map((item, index) => {
                    return <Product 
                    nama = {item.nama} 
                    harga = {item.harga} 
                    harga_diskon = {item.harga_diskon} 
                    image_url = {item.image_url} 
                    stock = {item.stock} is_diskon = {item.is_diskon}
                    />;
                })
            
            }
            </div>
        </div>
    );
}

export default ProductContainer;