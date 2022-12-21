import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { GlobalContext } from '../context/GlobalContext';
import { useNavigate, useParams } from 'react-router-dom';
import Loading from './Loading';
import { Layout } from 'antd';
const { Content } = Layout;

function DetailProduct() {
    const { id } = useParams();
    const { edit, setEdit, fetchProducts, loading, setLoading } = useContext(GlobalContext);
    const [loadingAll, setLoadingAll] = useState(false);

    // const [detail, setDetail] = useState({});
    const [detail, setDetail] = useState({
        nama: "",
        harga: 0,
        is_diskon: false,
        harga_diskon: 0,
        stock: 0,
        image_url: "",
    });

    const fetchProductDetail = async () => {
        setLoadingAll(true);
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get(`http://arhandev.xyz/public/api/final/products/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setDetail({
                nama: response.data.data.nama,
                harga_display: response.data.data.harga_display,
                harga_diskon_display: response.data.data.harga_diskon_display,
                is_diskon: response.data.data.is_diskon,
                image_url: response.data.data.image_url,
                stock: response.data.data.stock,
                category: response.data.data.category,
                description: response.data.data.description,
            });
        } catch (error) {
            console.log(error);
            alert(error.response.data.info);
        } finally {
            setLoadingAll(false);
        }
    };

    useEffect(() => {
        fetchProductDetail();
    }, []);

    return loading ? (
        <Loading />
    ) : (
        <Layout className="layout"
        >
            <Content
                style={{
                    backgroundColor: '#F3FAFF',
                    padding: '0 50px',
                }}
            >
                <div>
                    <div className="w-10/12 mx-auto mt-24" style={{ height: '75vh' }}>
                        <div className="grid grid-cols-12 gap-24 p-12  bg-white">
                            <div className="col-span-5">
                                <img className="w-full object-cover" style={{ height: '400px' }} alt={detail.nama} src={detail.image_url}></img>
                            </div>
                            <div className="col-span-7 flex flex-col justify-around">
                                <h1 className="text-4xl font-bold">{detail.nama}</h1>
                                <div class="mt-6">
                                    <p class="text-blue-800 text-xl -mb-1 line-through">
                                        Rp {detail.harga_display}</p>
                                    <p class="text-3xl text-red-500 font-bold">
                                        Rp {detail.harga_diskon_display}
                                    </p>
                                </div>
                                <div className="text-xl"><span className="font-bold">Kategori:</span><br></br> {detail.category} </div>
                                <div className="text-xl"><span className="font-bold">Deskripsi:</span><br></br>
                                    {detail.description}
                                </div>
                                <div className="">
                                    <p className="text-xl text-blue-500 mt-2 text-center">Stock {detail.stock}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Content>
        </Layout>
    )
}

export default DetailProduct;