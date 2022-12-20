import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { GlobalContext } from '../context/GlobalContext';
import { useNavigate, useParams } from 'react-router-dom';
import { Formik } from 'formik';
import * as Yup from 'yup';
import Loading from './Loading';

function DetailProduct() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { edit, setEdit, fetchProducts, loading, setLoading } = useContext(GlobalContext);
    const [loadingAll, setLoadingAll] = useState(false);

    const [detail, setDetail] = useState({});
    // const [product, setProduct] = useState([]);
    const fetchProfile = async () => {
        setLoadingAll(true);
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get(`http://arhandev.xyz/public/api/products/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setDetail(response.data.data.user);
        } catch (err) {
            console.log(err);
            alert(err.response.data.message);
            setLoadingAll(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    // const fetchProductDetail = async () => {
    //     setLoadingAll(true);
    //     try {
    //         const response = await axios.get(`http://arhandev.xyz/public/api/products/${id}`);
    //         if (response.data.data.is_diskon === 1) {
    //             setHasPromo(true);
    //         }
    //         setInput({
    //             nama: response.data.data.nama,
    //             harga: response.data.data.harga,
    //             harga_diskon: response.data.data.harga_diskon,
    //             is_diskon: response.data.data.is_diskon,
    //             image_url: response.data.data.image_url,
    //             stock: response.data.data.stock,
    //         });
    //     } catch (error) {
    //         console.log(error);
    //         alert(error.response.data.info);
    //     } finally {
    //         setLoadingAll(false);
    //     }
    // };

    return loading ? (
        <Loading />
    ) : (
        <div>
            <div class="w-10/12 mx-auto mt-24" style="height: 75vh;">
                <div class="grid grid-cols-12 gap-24 p-12  bg-white">
                    <div class="col-span-5"><img class="w-full object-cover" style="height: 400px;" alt=""
                        src="https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?ixlib=rb-4.0.3&amp;ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTV8fHByb2R1Y3R8ZW58MHx8MHx8&amp;auto=format&amp;fit=crop&amp;w=500&amp;q=60">
                    </div>
                    <div class="col-span-7 flex flex-col justify-around">
                        <h1 class="text-4xl font-bold">Mobil mobilan</h1>
                        <p class="text-3xl text-blue-800 font-bold">Rp 10.600</p>
                        <div class="text-xl"><span class="font-bold">Kategori:</span><br> {detail.nama}</div>
                        <div class="text-xl"><span class="font-bold">Deskripsi:</span><br> The idea is a box with zero width and
                            height. The actual width and height of the arrow is determined by the width of the border. In an up
                            arrow, for example, the bottom border is colored while the left and right are transparent, which
                            forms the triangle.</div>
                        <div class="">
                            <p class="text-xl text-blue-500 mt-2 text-center">Stock 2</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DetailProduct;