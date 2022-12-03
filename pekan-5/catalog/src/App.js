import './App.css';
import React, { useEffect, useState } from "react";
import Form from './component/Form';
import ProductContainer from './component/ProductContainer';
import axios from 'axios';

function App() {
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
    <>
		{/* <div className="container"> */}
			<Form />
			{/* <Form fetchData={fetchData} /> */}
      <ProductContainer/>
		{/* </div> */}
    </>
	);
}

export default App;
