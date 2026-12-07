import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './views/Navbar';
import { KezdolapView } from './views/KezdolapView';

export function App() {
    return (
        <BrowserRouter>
            <div className="container-fluid px-0 pb-3 main-wrapper">
                <Navbar />
                <Routes>
                    <Route path="/" element={<KezdolapView />} />
                    <Route path="/bolygok" element={<h2 className="p-3">A naprendszer égitestjei (Készül!)</h2>} />
                    <Route path="/hozzaadas" element={<h2 className="p-3">Új égitest feltöltése (Készül!)</h2>} />
                    <Route path="/bolygotorles" element={<h2 className="p-3">Égitest törlése (Készül!)</h2>} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;