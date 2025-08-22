    import { Link } from 'react-router-dom';
    
    function Navbar() {
        return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
            <div className="container">
            <Link className="navbar-brand" to="/">
                Clínica Dental
            </Link>
            <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNav"
                aria-controls="navbarNav"
                aria-expanded="false"
                aria-label="Toggle navigation"
            >
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                    <Link className="nav-link" to="/">
                    Inicio
                    </Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link" to="/services">
                    Servicios
                    </Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link" to="/about">
                    Sobre Nosotros
                    </Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link" to="/contact">
                    Contactanos
                    </Link>
                </li>
                <li className="nav-item">
                    <Link className="btn btn-light ms-2" to="/new-reservation">
                    Reservar Cita
                    </Link>
                </li>
                <li className="nav-item">
                    <Link className="nav-link" to="/login">
                    Admin Login
                    </Link>
                </li>
                </ul>
            </div>
            </div>
        </nav>
        );
    }
    
    export default Navbar;
    