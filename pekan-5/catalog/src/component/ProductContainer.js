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
                    image_url = {item.image_url} 
                    nama = {item.nama} 
                    harga = {item.harga} 
                    harga_diskon = {item.harga_diskon} 
                    stock = {item.stock} is_diskon = {item.is_diskon}
                    />;
                })
            
            }
            </div>
        </div>
    );
}

export default ProductContainer;