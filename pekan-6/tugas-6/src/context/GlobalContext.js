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
			const response = await axios.get('http://arhandev.xyz/public/api/products');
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
        <GlobalContext.Provider value={{ counter: counter, setCounter: setCounter, data: data, setEdit: setEdit, setData: setData, edit: edit, loading: loading, setLoading: setLoading, fetchProducts: fetchProducts }}>{children}</GlobalContext.Provider>
    );
};