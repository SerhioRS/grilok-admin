import React from 'react';
import {routes} from "../RouterList";
import {Link} from "react-router-dom";

function MainMenu({activeState}) {
    return (
        <div className={`main-menu ${activeState ? "active" : '' }`}>
            <div className="main-menu__menu-list">
                    {
                        routes.map(route => (
                            <Link to={route.path} key={route.path} >
                                <div className="menu-list__item">
                                    {route.text}
                                </div>
                            </Link>
                        ))
                    }
            </div>
        </div>
    );
}

export default MainMenu;