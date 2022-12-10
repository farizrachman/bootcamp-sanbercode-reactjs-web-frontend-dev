// import axios from 'axios';
import { useContext, useEffect, useState } from 'react';
import './App.css';
import ProductContainer from './components/ProductContainer';
import FormAdd from './components/FormAdd';
import TableProduct from './components/TableProduct';
import UpdateForm from './components/UpdateForm';
import { GlobalContext } from './context/GlobalContext';

function App() {
	// const [data, setData] = useState([]);
	// const [loading, setLoading] = useState(false);
	// const [edit, setEdit] = useState(false);
	const { counter, setCounter, edit, fetchProducts, loading } = useContext(GlobalContext);

	// const fetchProducts = async () => {
	// 	setLoading(true);
	// 	try {
	// 		const response = await axios.get('http://arhandev.xyz/public/api/products');
	// 		setData(response.data.data);
	// 		setLoading(false);
	// 	} catch (error) {
	// 		console.log(error);
	// 		setLoading(false);
	// 	}
	// };

	useEffect(() => {
		fetchProducts();
	}, []);


	return (
		<div>
			{edit === false ? <FormAdd /> : <UpdateForm />}

			<TableProduct />
			{/* {loading === true ? <h1 style={{ textAlign: 'center' }}>Loading....</h1> : <ProductContainer data={data} />} */}
			{loading === true ? <h1 style={{ textAlign: 'center' }}>Loading....</h1> : <ProductContainer />}
		</div>
	);
}

export default App;
