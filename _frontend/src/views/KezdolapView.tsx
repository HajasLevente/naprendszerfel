import React from 'react';
import { useNavigate } from 'react-router-dom';

export const KezdolapView: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="start">
            <h1>A naprendszer bolygói</h1>

            <div className="row text-center">
                <div className="col-12 col-sm-6">
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => navigate('/bolygotorles')}
                    >
                        Égitest törlése
                    </button>
                </div>
                <div className="col-12 col-sm-6">
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => navigate('/hozzaadas')}
                    >
                        Új égitest rögzítése
                    </button>
                </div>
            </div>
        </div>
    );
};