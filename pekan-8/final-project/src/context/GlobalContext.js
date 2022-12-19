import React, { createContext, useState } from 'react';
import axios from 'axios';

export const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
	const [counter, setCounter] = useState(0);
	const [data, setData] = useState([]);
	const [edit, setEdit] = useState(false);
	const [loading, setLoading] = useState(false);

	const fetchProducts = async () => {
		setLoading(true);
		try {
			// const response = await axios.get('https://arhandev.xyz/public/api/final/products');
			const response = await axios.get('https://arhandev.xyz/public/api/final/products', {
				headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
			});
			setData(response.data.data);
			setLoading(false);
		} catch (error) {
			console.log(error);
			setLoading(false);
		} finally {
			setLoading(false);
		}
	};

	return (
		<GlobalContext.Provider value={{ counter: counter, setCounter: setCounter, data: data, setData: setData, edit: edit, setEdit: setEdit, loading: loading, setLoading: setLoading, fetchProducts: fetchProducts }}>{children}</GlobalContext.Provider>
	);
};