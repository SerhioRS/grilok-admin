import { useState, useEffect } from 'react';
import axios from 'axios';

export const useTable = (props) => {
    
    const { getEndpoint, deleteEndpoint, createEndpoint, updateEndpoint } = props;

    const [dataState, setDataState] = useState({});

    const fetchData = async ()=>{
        try{
            const response = await axios.get(getEndpoint)
            setDataState(response.data)
        }catch(err){
            console.log(err)
        }
    }

    useEffect(()=>{
        fetchData();
    }, []);

    const deleteMethod = async (id) =>{
        try{
            const response = await axios.post(deleteEndpoint, {id:id})
            fetchData()
        }catch(err){
            console.log(err)
        }
    }

    const createMethod = async () => {
                
    }

    return {dataState, deleteMethod, createMethod}
}