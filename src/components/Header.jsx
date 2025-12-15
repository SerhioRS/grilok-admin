import React from 'react';

function Header({burgerState, toggleBurger}) {

    return (
        <header>
            <div onClick={()=>toggleBurger()} className={`burger ${burgerState ? 'active' : ''} `}></div>
            <div className="logo">
                <h1>Admin Panel</h1>
            </div>
        </header>
    );
}

export default Header;