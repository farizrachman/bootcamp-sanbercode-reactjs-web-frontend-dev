import React, { useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { GlobalContext } from '../context/GlobalContext';
import { Link } from 'react-router-dom';
import Loading from './Loading';
import { Layout } from 'antd';
import { Space, Table, Input, Select, message } from 'antd';
import { AudioOutlined } from '@ant-design/icons';

function TableProduct() {
  const { data, setData, setEdit, fetchProducts, loading, setLoading } = useContext(GlobalContext);
  const { Content } = Layout;

  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  // const [displayData, setDisplayData] = useState([]);
  // const [product, setProduct] = useState([]);

  const { Search } = Input;
  const suffix = (
    <AudioOutlined
      style={{
        fontSize: 16,
        color: '#1890ff',
      }}
    />
  );

  const handleDelete = async productId => {
    let confirm = window.confirm('Apakah kamu yakin ingin menghapus ini?');
    if (confirm == true) {
      try {
        // const response = await axios.delete(`https://arhandev.xyz/public/api/final/products/${product.id}`);
        const response = await axios.delete(`https://arhandev.xyz/public/api/final/products/${productId}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        });

        // alert("Berhasil delete");
        message.success({
          content: 'Data product berhasil di delete!',
          duration: 5,
        });
        fetchProducts();
      } catch (error) {
        // console.log(error);
        message.success({
          content: 'Data product gagal di delete, terjadi suatu error!',
          duration: 5,
        });
        // alert("Gagal delete");
      }
    }
  };

  const handleEdit = data => {
    setEdit(data);
  };

  // const fetchProductsAll = async () => {
  //   setLoading(true);
  //   try {
  //     const response = await axios.get('https://arhandev.xyz/public/api/final/products', {
  //       headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
  //     });
  //     setProduct(response.data.data);
  //     setDisplayData(response.data.data);
  //   } catch (error) {
  //     console.log(error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const handleChange = event => {
  //   setSearch(event.target.value);
  // };

  // const handleChangeSelect = event => {
  //   console.log(`selected ${event.target.value}`);
  //   setFilterCategory(event.target.value);

  //   // setInput({ ...input, [event.target.name]: event.target.value });
  // };

  const handleChangeSelect = (event) => {
    setFilterCategory(event.target.value);

    let arrFilter = [...data];

    if (filterCategory !== '') {
      arrFilter = arrFilter.filter(data => data.category == event);
      console.log(arrFilter);
    }
    setData(arrFilter);
  };


  const onSearch = (event) => {
    setSearch(event.target.value);
  };

  // const handleChangeSelect = (value) => {

  //   setFilterCategory(value);
  //   let arrFilter = [...data];

  //   if (filterCategory !== '') {
  //     arrFilter = arrFilter.filter(data => data.category == value);
  //   }
  //   setData(arrFilter);
  // };

  const onFilter = () => {
    let arrFilter = [...data];

    // if (filterCategory !== '') {
    //   arrFilter = arrFilter.filter(data => data.category == filterCategory);
    // } else {
    //   setFilterCategory(data.category);
    // }

    if (search !== '') {
      arrFilter = arrFilter.filter(data => data.nama.toLowerCase().includes(search.toLowerCase()));
    }
    setData(arrFilter);
  };

  const onReset = () => {
    setData(data);
    setSearch('');
    setFilterCategory('');
  };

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
          <div className="flex items-center gap-2">

            <Link to={`/setting/${record.id}`}>
              <button
                // style={{ backgroundColor: '#B97E11', border: '1px solid #B97E11', padding: '10px 15px', fontWeight: 'bold', color: 'white' }}
                className="py-2 px-4 border-2 border-yellow-400 bg-yellow-400 text-white font-bold rounded-lg">
                Edit
              </button>
            </Link> <span> </span>
            <button
              // style={{ backgroundColor: '#C52425', border: '1px solid #C52425', padding: '10px 15px', fontWeight: 'bold', color: 'white' }}
              // onClick={() => handleDelete(record.id)} 
              onClick={() => {
                handleDelete(record.id);
              }}
              className="py-2 px-4 border-2 border-red-400 bg-red-400 text-white font-bold rounded-lg">
              Delete
            </button>

          </div>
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
      create_by: product.user.name,
      // create_date: product.user.name,
      create_date: product.created_at,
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
          <div className="flex justify-end items-center gap-6 my-12">
            <div>
              <select
                name="category"
                className="w-48 bg-white border border-gray-300 text-gray-900 text-sm focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                onChange={handleChangeSelect} value={filterCategory}
                // onClick={onFilter}
              >
                <option selected disabled>Filter Kategori</option>
                <option value="teknologi">Teknologi</option>
                <option value="makanan">Makanan</option>
                <option value="minuman">Minuman</option>
                <option value="lainnya">Lainnya</option>
              </select>
              {/* <Select
                name="category" onChange={handleChangeSelect} value={filterCategory}
                defaultValue="Filter Kategori"
                style={{
                  width: 160,
                }}
                options={[
                  {
                    value: '0',
                    disabled: true,
                    label: 'Filter Kategori',
                  },
                  {
                    value: '1',
                    label: 'Teknologi',
                  },
                  {
                    value: '2',
                    label: 'Makanan',
                  },
                  {
                    value: '3',
                    label: 'Minuman',
                  },
                  {
                    value: '4',
                    label: 'Lainnya',
                  },
                ]}
              /> */}
            </div>
            <div>
              <Space direction="vertical">
                <Search
                  allowClear
                  onSearch={onFilter}
                  onChange={onSearch}
                  placeholder="Search..."
                  value={search}
                  name="search"
                  style={{
                    width: 270,
                  }}
                />
              </Space>
              {/* <button onClick={onReset} className="border px-4 py-2 bg-red-200 rounded-md">
                Reset
              </button> */}

            </div>
            {/* <button onClick={onFilter} className="border px-4 py-2 bg-blue-200 rounded-md">
              Filter
            </button>
            <button onClick={onReset} className="border px-4 py-2 bg-red-200 rounded-md">
              Reset
            </button> */}
          </div>

          <Table columns={columns} dataSource={field} />
        </div>
      </Content>
    </Layout>
  );
}

export default TableProduct;