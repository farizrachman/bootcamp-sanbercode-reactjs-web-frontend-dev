// import React, { useContext, useEffect } from 'react';
import React, { useContext } from 'react';
import axios from 'axios';
import { GlobalContext } from '../context/GlobalContext';

function TableProduct() {
    const { counter, data, setEdit, fetchProducts } = useContext(GlobalContext);

    // const [data, setData] = useState([""]);

    const handleDelete = async product => {
        try {
            const response = await axios.delete(`https://arhandev.xyz/public/api/products/${product.id}`);
            // console.log(response.data.data);
            alert("Berhasil delete");
            fetchProducts();
        } catch (error) {
            console.log(error);
            alert("Gagal delete");
        }
    };

    const handleEdit = product => {
        setEdit(product);
    }

    // useEffect(() => {
    //   fetchProducts();
    // }, [])


    return (
        <div className='product-container'>
            <table className='table'>
                <tr>
                    <th>Nama</th>
                    <th>Harga</th>
                    <th>Stock</th>
                    <th>Status Diskon</th>
                    <th>Harga Diskon</th>
                    <th>Gambar</th>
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
                                    (product.is_diskon == true)
                                        ? <td>Aktif</td>
                                        : <td>Tidak Aktif</td>
                                }
                                {
                                    (product.is_diskon == true)
                                        ? <td>Rp. {product.harga_diskon}</td>
                                        : <td>-</td>
                                }
                                <td><img src={product.image_url} alt="{product.nama}" width="50%" height="50%" /></td>
                                <td>
                                    <div className="action">
                                        <button style={{ backgroundColor: '#B97E11', border: '1px solid #B97E11', padding: '10px 15px', fontWeight: 'bold', color: 'white' }} onClick={() => handleEdit(product)} className="btn btn-edit">Edit</button><span> </span>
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