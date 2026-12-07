import React from 'react';
import { NavLink } from 'react-router-dom';

export const Navbar: React.FC = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-light">
            <div className="container-fluid justify-content-center">
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Navigáció váltása"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/" end>Kezdőoldal</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/bolygok">A naprendszer égitestjei</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/hozzaadas">Új égitest feltöltése</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/bolygotorles">Égitest törlése</NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};