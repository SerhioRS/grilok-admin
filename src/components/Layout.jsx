import React, {useState} from 'react';
import Header from "./Header";
import MainMenu from "./MainMenu";
import Modal from "./Modal";

const Layout = ({children}) => {

    const [burgerState, setBurgerState] = useState(false);

    const toggleBurger = () => {
        setBurgerState(!burgerState);
    }

    return (
        <>
            <main>
                <Header burgerState={burgerState} toggleBurger={toggleBurger} />
                {children}
                <MainMenu activeState={burgerState} />
            </main>
            <Modal/>
        </>

    );
};

export default Layout;
