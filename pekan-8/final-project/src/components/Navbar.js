import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Navbar() {

	const navigate = useNavigate();

	const onLogout = async () => {
		try {
			const response = await axios.post(
				'https://arhandev.xyz/public/api/final/logout',
				{},
				{ headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
			);
			localStorage.removeItem('token');
			localStorage.removeItem('username');
			navigate('/');
		} catch (error) {
			alert(error.response.data.info);
		}
	};


	return (
		// <div>
		//     <Link to="/">
		//         <p style={{ color: 'white', textDecoration: 'none' }}>Home</p>
		//     </Link>
		//     <Link to="/tables">
		//         <p style={{ color: 'white', textDecoration: 'none' }}>Table</p>
		//     </Link>

		// </div>

		<div className="bg-white-600 py-4 text-white text-xl shadow-md">
			<div className="w-10/12 mx-auto flex justify-between items-center">
				<nav className="flex gap-8">
					<div class="col-span-2 justify-self-center">
						<img src="../images/toko.png" className="w-24" alt="" />
					</div>
					<Link to="/">
						<div className="hover:bg-sky-500">Home</div>
					</Link>
					<Link to="/products">
						<div className="hover:bg-sky-500">Products</div>
					</Link>
				</nav>
				<div className="hidden w-full md:block md:w-auto" id="navbar-dropdown">
					<ul
						className="flex flex-col p-4 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 md:mt-0 md:text-sm md:font-medium md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
						<li>
							<button id="dropdownNavbarLink" data-dropdown-toggle="dropdownNavbar"
								className="flex items-center justify-between w-full py-2 pl-3 pr-4 font-medium text-gray-700 rounded hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 md:w-auto dark:text-gray-400 dark:hover:text-white dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent">Dropdown
								<svg className="w-5 h-5 ml-1" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20"
									xmlns="http://www.w3.org/2000/svg">
									<path fill-rule="evenodd"
										d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
										clip-rule="evenodd"></path>
								</svg></button>
							<div id="dropdownNavbar"
								className="z-10 hidden font-normal bg-white divide-y divide-gray-100 rounded shadow w-44 dark:bg-gray-700 dark:divide-gray-600">
								<ul className="py-1 text-sm text-gray-700 dark:text-gray-400" aria-labelledby="dropdownLargeButton">
									<li>
										<a href="#"
											className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Dashboard</a>
									</li>
									<li>
										<a href="#"
											className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Settings</a>
									</li>
									<li>
										<a href="#"
											className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Earnings</a>
									</li>
								</ul>
								<div className="py-1">
									<a href="#"
										className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-400 dark:hover:text-white">Sign
										out</a>
								</div>
							</div>
						</li>
					</ul>
				</div>
				{localStorage.getItem('token') === null ? (
					<nav className="flex gap-4">
						<Link to="/login">
							<div className="px-6 border-2 border-white bg-sky-500 text-white rounded-lg font-bold py-1 ">Login</div>
						</Link>
						<Link to="/register">
							<div className="px-6 border-2 bg-sky-500 bg-white text-white rounded-lg font-bold py-1 ">
								Register
							</div>
						</Link>
					</nav>
				) : (
					<nav className="flex gap-4 items-center text-blue-500">
						<div className="font-bold">Hi, {localStorage.getItem('username')}</div>
						<button
							onClick={onLogout}
							className="px-6 py-1 border-2 border-red-400 text-red-400 bg-white rounded-lg">
							Logout
						</button>
					</nav>
				)}
			</div>
		</div>


	)
}

export default Navbar;