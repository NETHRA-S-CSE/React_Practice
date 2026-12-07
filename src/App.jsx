import { BrowserRouter, Navigate, NavLink, Route, Routes } from 'react-router-dom';
import Cr from './Cr.jsx';
import IncDec from './IncDec.jsx';
import Table1 from './Table1.jsx';

function App() {
    return (
        <BrowserRouter>
            <div className="app-shell">
                <nav className="app-nav" aria-label="Page navigation">
                    <NavLink to="/counter">Counter</NavLink>
                    <NavLink to="/table1">Table CRUD</NavLink>
                    <NavLink to="/cr">Switch pages</NavLink>
                </nav>
                <main className="page-content">
                    <Routes>
                        <Route path="/" element={<Navigate to="/counter" replace />} />
                        <Route path="/counter" element={<IncDec />} />
                        <Route path="/table1" element={<Table1 />} />
                        <Route path="/cr" element={<Cr />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;
