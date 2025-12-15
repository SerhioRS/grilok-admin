import {createSlice} from "@reduxjs/toolkit";

const initialState = {
    isOpen: false,
    typeModal: null,
    propsModal: null
}

export const modalSlice = createSlice ({
    name: "modal",
    initialState: initialState,
    reducers: {
        openModal: (state, action) => {
            console.log(action.payload);
            state.isOpen = true;
            state.typeModal = action.payload.typeModal;
            state.propsModal = action.payload.propsModal;
        },
        closeModal: (state) => {
            state.isOpen = false;
            state.typeModal = null;
            state.propsModal = null;
        }
    }
});

export const { openModal, closeModal } = modalSlice.actions;