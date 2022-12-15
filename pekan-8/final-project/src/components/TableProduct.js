import React, { useContext, useEffect } from 'react';
import axios from 'axios';
import { GlobalContext } from '../context/GlobalContext';
import { Link } from 'react-router-dom';

function TableProduct() {
    const { counter, data, setEdit, fetchProducts, loading } = useContext(GlobalContext);

    // const [data, setData] = useState([""]);

    const handleDelete = async product => {
        let confirm = window.confirm('Apakah kamu yakin ingin menghapus ini?');
        if (confirm == true) {
            try {
                const response = await axios.delete(`https://arhandev.xyz/public/api/final/products/${product.id}`);
                // console.log(response.data.data);
                alert("Berhasil delete");
                fetchProducts();
            } catch (error) {
                console.log(error);
                alert("Gagal delete");
            }
        }
    };

    const handleEdit = product => {
        setEdit(product);
    }

    useEffect(() => {
        fetchProducts();
    }, [])

    return loading ? (
        // <div className='product-container'>
        <div style={{ textAlign: 'center', fontSize: '40px', margin: '20px' }}>Loading.....</div>
    ) : (
        <div className='container'>
            <div style={{ width: '100%', margin: 'auto', paddingBottom: '5px', display: 'flex', justifyContent: 'flex-end' }}>
				<Link to="/create">
					<button
						style={{
							backgroundColor: 'blue',
							color: 'white',
							fontWeight: 'bold',
							padding: '10px 20px',
							borderRadius: '5px',
						}}
					>
						Add Product
					</button>
				</Link>
			</div>
            <table className='table'>
                <tr>
                    <th>Nama</th>
                    <th>Harga</th>
                    <th>Stock</th>
                    <th>Status Diskon</th>
                    <th>Harga Diskon</th>
                    {/* <th>Gambar</th> */}
                    <th>Action</th>
                </tr>
                {data.map((product, index) => {
                    return (
                        <>
                            <tr>
                                <td>{product.nama}</td>
                                <td>Rp. {product.harga}</td>
                                <td>{product.stock}</td>
                                {/* <td>{product.is_diskon}</td> */}
                                {
                                    (product.is_diskon === true)
                                        ? <td>Aktif</td>
                                        : <td>Tidak Aktif</td>
                                }
                                {
                                    (product.is_diskon === true)
                                        ? <td>Rp. {product.harga_diskon}</td>
                                        : <td>-</td>
                                }
                                {/* <td><img src={product.image_url} alt="{product.nama}" width="50%" height="50%" /></td> */}
                                <td>
                                    <div className="action">
                                        <Link to={`/edit/${product.id}`}>
                                            {/* <button style={{ backgroundColor: '#B97E11', border: '1px solid #B97E11', padding: '10px 15px', fontWeight: 'bold', color: 'white' }} onClick={() => handleEdit(product)} className="btn btn-edit">Edit</button> */}
                                            <button style={{ backgroundColor: '#B97E11', border: '1px solid #B97E11', padding: '10px 15px', fontWeight: 'bold', color: 'white' }} className="btn btn-edit">Edit</button>
                                        </Link> <span> </span>
                                        <button style={{ backgroundColor: '#C52425', border: '1px solid #C52425', padding: '10px 15px', fontWeight: 'bold', color: 'white' }} onClick={() => handleDelete(product)} className="btn btn-delete">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        </>
                    );
                })

                }
            </table >
        </div >
    );
}

export default TableProduct