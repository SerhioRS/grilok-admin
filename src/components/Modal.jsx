import React from 'react';
import {useSelector} from "react-redux";
import CreateModal from "./modals/CreateModal";
import {useDispatch} from "react-redux";
import {closeModal} from "../store/slices/modalSlice";

const Modal = () => {
    const dispatch = useDispatch();
    const {isOpen, typeModal, propsModal} = useSelector((state) => state.modal);

    let modalComponent, title;
    console.log(propsModal)

    switch (typeModal){
        case 'MODAL_CREATE':
            title = 'Создать';
            modalComponent = <CreateModal fields={propsModal}/>;
            break;
            default:
                modalComponent = <h1>test</h1>;
        break;
    }

    if(!isOpen){
        return null;
    }

    return (
        <div className='modal-wrapper'>
            <div className="modal-container">
                <div className="modal__header">
                    <div className="modal-header__section">
                        <h2>{title}</h2>
                    </div>
                    <div className="modal-header__section">
                        <div onClick={()=>dispatch(closeModal())} className="burger active"></div>
                    </div>
                </div>
                {modalComponent}
            </div>
        </div>
    );
};

export default Modal;