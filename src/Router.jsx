function Navbar()
{
    return (
        <nav>
            <a href="/">Home</a>
            <a href="/curd">Curd</a>
            <a href="/incdec">IncDec</a>
        </nav>
    );
}

function Router()
{
    return (
        <Router >
            <Navbar/>
            <Routes>
                <Route path="/" element={<Table1/>}/>
                <Route path="/curd" element={<Curd/>}/>
                <Route path="/incdec" element={<IncDec/>}/>
            </Routes>
        </Router>
    );
}

export default Router;