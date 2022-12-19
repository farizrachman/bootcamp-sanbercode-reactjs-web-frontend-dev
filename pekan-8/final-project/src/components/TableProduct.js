import React, { useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { GlobalContext } from '../context/GlobalContext';
import { Link } from 'react-router-dom';
import Loading from './Loading';
import { Layout } from 'antd';
import { Space, Table } from 'antd';

function TableProduct() {
  const { data, setEdit, fetchProducts, loading } = useContext(GlobalContext);
  const { Content } = Layout;

  const [search, setSearch] = useState('');
	const [filterHighlight, setFilterHighlight] = useState('');
	const [displayData, setDisplayData] = useState([]);

  const handleDelete = async productId => {
    let confirm = window.confirm('Apakah kamu yakin ingin menghapus ini?');
    if (confirm == true) {
      try {
        // const response = await axios.delete(`https://arhandev.xyz/public/api/final/products/${product.id}`);
        const response = await axios.delete(`https://arhandev.xyz/public/api/final/products/${productId}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        });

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
  };

  // const handleChange = event => {
  //   setSearch(event.target.value);
  // };

  // const handleChangeSelect = event => {
  //   setFilterHighlight(event.target.value);
  // };

  // const onFilter = () => {
  //   let arrFilter = [...product];
  //   if (filterHighlight !== '') {
  //     arrFilter = arrFilter.filter(product => product.highlight == filterHighlight);
  //   }

  //   if (search !== '') {
  //     arrFilter = arrFilter.filter(product => product.judul.toLowerCase().includes(search.toLowerCase()));
  //   }
  //   setDisplayData(arrFilter);
  // };

  // const onReset = () => {
  //   setDisplayData(product);
  //   setSearch('');
  //   setFilterHighlight('');
  // };


  useEffect(() => {
    fetchProducts();
  }, [])

  const columns = [
    {
      title: 'Nama',
      dataIndex: 'nama',
      key: 'nama',
      // render: (text) => <a>{text}</a>,
    },
    {
      title: 'Harga',
      dataIndex: 'harga',
      key: 'harga',
      render: (text) => <div>Rp. {text}</div>,
    },
    {
      title: 'Harga Diskon',
      dataIndex: 'harga_diskon',
      key: 'harga_diskon',
      render: (text) => <div>Rp. {text}</div>,
    },
    {
      title: 'Image',
      dataIndex: 'image_url',
      key: 'image_url',
      render: (text, record) => {
        return (
          <div>
            <img src={record.image_url} alt={record.nama} className="w-32 h-32 object-cover" />
            {/*<Avatar src={record.productimage}/> */}
            {/* <div>
              <div>{record.nama}</div>
              <a href="javascript:alert('ciao');">{record.nama}</a>
            </div> */}
          </div>
        );
      },
    },
    {
      title: 'Stock',
      dataIndex: 'stock',
      key: 'stock',
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
    },
    {
      title: 'Dibuat oleh',
      dataIndex: 'create_by',
      key: 'create_by',
    },
    {
      title: 'Dibuat pada',
      dataIndex: 'create_date',
      key: 'create_date',
    },
    {
      title: 'Action',
      // dataIndex: 'action',
      key: 'action',
      render: (text, record, product) => {
        return (
          <Space size="middle">

            <Link to={`/edit/${record.id}`}>
              <button style={{ backgroundColor: '#B97E11', border: '1px solid #B97E11', padding: '10px 15px', fontWeight: 'bold', color: 'white' }} className="btn btn-edit">Edit</button>
            </Link> <span> </span>
            <button style={{ backgroundColor: '#C52425', border: '1px solid #C52425', padding: '10px 15px', fontWeight: 'bold', color: 'white' }}
              // onClick={() => handleDelete(record.id)} 
              onClick={() => {
                handleDelete(record.id);
              }}

              className="btn btn-delete">Delete</button>
          </Space>
        );
      },
    },
  ];

  const field = [];
  data.map((product, index) => {
    // console.log(product.user.name);
    field.push({
      id: product.id,
      nama: product.nama,
      harga: product.harga,
      harga_diskon: product.harga_diskon,
      image_url: product.image_url,
      stock: product.stock,
      category: product.category,
      create_by: product.created_at,
      // create_date: product.user.name,
      create_date: product.user.name,
      // tags: ['nice', 'developer'],
    });
    // console.log(field);
  });

  return loading ? (
    <Loading />
  ) : (
    <Layout className="layout">
      <Content
        style={{
          backgroundColor: '#F3FAFF',
          padding: '0 50px',
        }}
      >
        <div className="my-12 w-10/12 mx-auto">
          <div className="flex justify-between">
            <h1 className="text-3xl font-bold">Setting Product</h1>
            <a href="/products">
              <Link to="/create">
                <button className="bg-primary bg-sky-600 text-white rounded-xl border-2 border-primary py-2 px-6 text-lg font-bold my-5">Buat Product</button>
              </Link>
            </a>
          </div>
          <Table columns={columns} dataSource={field} />
        </div>
      </Content>
    </Layout>
  );
}

export default TableProduct