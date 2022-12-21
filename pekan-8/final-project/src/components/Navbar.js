import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { DownOutlined, SmileOutlined } from '@ant-design/icons';
import { Dropdown, Menu, Space } from 'antd';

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

	const menu = (
		<Menu
			items={[
				{
					key: '1',
					label: (
						// <a target="_blank" rel="noopener noreferrer">
						<Link to="/setting">
							<div className="text-black">Setting</div>
						</Link>
						// </a>
					),
				},
				{
					key: '2',
					// danger: true,
					label: (
						<button
							onClick={onLogout}
							className="text-red-500 hover:bg-red-500-500">
							Logout
						</button>
					),
				},
			]}

			// style={{
			// 	backgroundColor: '#F3FAFF',
			// }}
			// className="hover:bg-sky-500"
		/>
	);


	return (
		<div className="bg-white-600 py-4 text-white text-xl shadow-md">
			<div className="w-10/12 mx-auto flex justify-between items-center">
				<nav className="flex gap-8">
					<div className="col-span-2 justify-self-center">
						<img src="../images/toko.png" className="w-24" alt="" />
					</div>
					<div className="px-1"></div>
					<Link to="/">
						{/* <div className="hover:bg-sky-500 hover:text-gray-700 focus:text-gray-700 p-0">Home</div> */}
						<div className="hover:text-gray-700 focus:text-gray-700 p-0 hover:border-b-4 border-blue-400">Home</div>
					</Link>
					<Link to="/products">
						<div className="hover:text-gray-700 focus:text-gray-700 p-0 hover:border-b-4 border-blue-400">Products</div>
					</Link>
				</nav>

				{localStorage.getItem('token') === null ? (
					<nav className="flex gap-4">
						<Link to="/login">
							{/* <div className="px-6 border-2 border-white bg-sky-500 text-white rounded-lg font-bold py-1 ">Login</div> */}
							{/* <div className="bg-primary bg-sky-700 text-white h-11 px-6 flex items-center justify-center rounded-xl border-2 border-primary text-lg font-bold">Login</div> */}
							<div className="bg-sky-700 text-white h-11 px-6 flex items-center justify-center rounded-xl border-2 border-sky-700 text-lg font-bold">Login</div>
						</Link>
						<Link to="/register">
							{/* <div className="px-6 border-2 bg-sky-500 text-white rounded-lg font-bold py-1 "> */}
							<div className="bg-white text-sky-700 h-11 px-6 flex items-center justify-center rounded-xl border-2 border-sky-700 text-lg font-bold">
							{/* bg-white text-primary h-11 px-6 flex items-center justify-center rounded-xl border-2 border-primary text-lg font-bold */}
								Register
							</div>
						</Link>
					</nav>
				) : (
					<Dropdown overlay={menu} >
						<ul>
							<li>
								<a onClick={(e) => e.preventDefault()}>
									<Space>
										Hi, {localStorage.getItem('username')}
										<DownOutlined
										/>
									</Space>
								</a>
							</li>
						</ul>
					</Dropdown>
				)}
			</div>
		</div >
	)
}

export default Navbar;