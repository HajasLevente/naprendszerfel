import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './views/Navbar';
import { KezdolapView } from './views/KezdolapView';
import { BolygokView } from './views/BolygokView';

export function App() {
    return (
        <BrowserRouter>
            <div className="container-fluid px-0 pb-3 main-wrapper">
                <Navbar />
                <Routes>
                    <Route path="/" element={<KezdolapView />} />
                    <Route path="/bolygok" element={<BolygokView />} />
                    <Route path="/hozzaadas" element={<h2 className="p-3">Új égitest feltöltése (következő feladat)</h2>} />
                    <Route path="/bolygotorles" element={<h2 className="p-3">Égitest törlése (következő feladat)</h2>} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;