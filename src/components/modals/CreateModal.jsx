import React from 'react';
import {useForm} from 'react-hook-form'
import axios from 'axios'

const CreateModal = ({fields}) => {
    const fieldsList = fields.fields;
    const keys = Object.keys(fieldsList[0]);

    const {register, handleSubmit} = useForm({
        mode: 'onChange',
    })

    const createCategory = async (data) => {
        try{
            const response = await axios.post(fields.other.endpoint, data)
            console.log(response.data)
        }catch(err){
           console.log(err)
        }
    }

    const onSubmit = async (data) => {
        await createCategory(data)
    }

    return (
        <div className=''>
            <form action="" onSubmit={handleSubmit(onSubmit)}>
                {
                    keys.map((field, index) => {
                        if(field !== 'id') {
                            return (
                                <>
                                <label for={field}>{field}</label>
                                <input
                                    id={field}
                                    key={index}
                                    type="text"
                                    placeholder={field}
                                    {...register(
                                        field,
                                        {
                                            required:  `${field} is required`,
                                        }
                                    )}
                                />
                                </>
                            );
                        }
                    })
                }

                <button type='submit'>submit</button>
            </form>
        </div>
    );
};

export default CreateModal;
