import React, { useState, useEffect } from 'react';
import axios from "axios";
import Table from "../components/Table";
import {useDispatch} from "react-redux";
import {openModal} from "../store/slices/modalSlice";
import { categoryTable } from '../constants';

function Category() {

    const dispatch = useDispatch();

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await axios.get('http://localhost:5000/product/categories');
            setCategories(response.data);
            setError(null);
        } catch (err) {
            setError(err.message || 'Ошибка загрузки данных');
            console.error('Ошибка при загрузке:', err);
        } finally {
            setLoading(false);
        }
    };

    const deleted = async (id) => {
        try{
            setLoading(true);
            await axios.post(`http://localhost:5000/product/category/delete`, {
                id: id
            });
            await fetchData();
        }catch (error) {
            setError(error.message || 'Ошибка при удалении');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="container">
                <div className="inner">
                    <p>Загрузка данных...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container">
                <div className="inner">
                    <p style={{ color: 'red' }}>Ошибка: {error}</p>
                    <button onClick={fetchData}>Повторить попытку</button>
                </div>
            </div>
        );
    }

    return (
        <div className="container">
            <div className="inner">
                <div className="adminComponent">

                    <div className="controllPanel">
                        <button
                            onClick={()=>{dispatch(openModal({
                                typeModal: 'MODAL_CREATE',
                                propsModal: {fields: categories, other: { endpoint: 'http://localhost:5000/product/category/create'}},
                            }))}}
                            className='primary-button'
                        >
                            Создать
                        </button>
                    </div>

                    <Table data={categories} titles={categoryTable} deleted={deleted} />
                </div>

            </div>
        </div>
    );
}

export default Category;