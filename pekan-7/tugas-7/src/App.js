import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import CreateForm from './pages/CreateForm';
import TablePage from './pages/Tables';
import UpdatePage from './pages/UpdatePage';

const router = createBrowserRouter([
	{
		path: '/',
		element: <Home />,
	},
	{
		path: '/tables',
		element: <TablePage />,
	},
	{
		path: '/create',
		element: <CreateForm />,
	},
	{
		path: '/edit/:id',
		element: <UpdatePage />,
	},
]);

function App() {
	// const [data, setData] = useState([]);
	// const [loading, setLoading] = useState(false);
	// const [edit, setEdit] = useState(false);

	// const { counter, setCounter, edit, fetchProducts, loading } = useContext(GlobalContext);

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

	// useEffect(() => {
	// 	fetchProducts();
	// }, []);


	return (
		<div>
			<RouterProvider router={router} />
		</div>
	);
}

export default App;
