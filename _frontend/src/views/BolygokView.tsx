export const BolygokView = () => {
    return (
        <div className="px-4 py-3">
            <h1 className="mb-3">A naprendszer égitestjei</h1>

            {/* Típus szerinti szűrő sáv */}
            <div className="row mb-4">
                <div className="col-12 col-md-6 col-lg-4">
                    <label htmlFor="tipusSelect" className="form-label fw-bold">
                        Szűrés típus szerint:
                    </label>
                    <select id="tipusSelect" className="form-select">
                        <option value="">Összes típus</option>
                        <option value="1">Föld-típusú bolygó</option>
                        <option value="2">Gázóriás</option>
                        <option value="3">Törpebolygó</option>
                    </select>
                </div>
            </div>

            {/* Kártyás megjelenítés (egyetlen minta kártya) */}
            <div className="row g-4">
                <div className="col-12 col-md-6 col-lg-4">
                    <div className="card h-100 shadow-sm">
                        <div className="card-header bg-dark text-white fw-bold fs-5">
                            Föld
                        </div>
                        <div className="card-body d-flex flex-column">
                            <span className="badge bg-secondary align-self-start mb-2">
                                Föld-típusú bolygó
                            </span>
                            <p className="card-text">
                                A Naptól számított harmadik bolygó a Naprendszerben, ahol a legnagyobb a sűrűség és a felszíni gravitáció a kőzetbolygók között.
                            </p>
                            <ul className="list-group list-group-flush mt-auto">
                                <li className="list-group-item px-0">
                                    <strong>Tömeg:</strong> 5,97 × 10²⁴ kg
                                </li>
                                <li className="list-group-item px-0">
                                    <strong>Naptól való távolság:</strong> 1 AU
                                </li>
                                <li className="list-group-item px-0">
                                    <strong>Átmérő:</strong> 12 742 km
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};