import './Navbar.css'
function Navbar() {
    return(
        <nav className="navbar navbar-expand-lg sticky-top" data-aos= "zoom-out" data-aos-duration="3000">
            <div className="container">
                <a href="#home" className="navbar-brand fw-bold fs-3" style={{ color:'var(--color-brown)'}}>
                    Toast & Brew
                </a>
                <button className="navbar-toggler" type="button" data-bs-toggle='collapse' data-bs-toggle='#navbarNav'>
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto gap-3">
                        <li className="nav-item">
                            <a href="#home" className="nav-link nav-link-custom fw-medium" >Home</a>
                        </li>
                        <li className="nav-item">
                            <a href="#about" className="nav-link nav-link-custom fw-medium" >About</a>
                        </li>
                        <li className="nav-item">
                            <a href="#menu" className="nav-link nav-link-custom fw-medium" >Menu</a>
                        </li>
                        <li className="nav-item">
                            <a href="#gallery" className="nav-link nav-link-custom fw-medium" >Gallery</a>
                        </li>
                        <li className="nav-item">
                            <a href="#contact" className="btn fw-semibold btn-reserve rounded-pill px-4" >Reserve a Table</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;