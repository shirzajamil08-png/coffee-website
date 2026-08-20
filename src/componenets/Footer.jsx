import './Footer.css'

function Footer() {
    return(
        <footer className="footer-section">
            <div className="container">
                <div className="row gy-4">
                    <div className="col-md-4">
                        <h3 className="footer-brand mb-3">Toast & Brew</h3>
                        <p className="footer-text">
                            Freshly brewed coffee, warm toasts, and a cozy corner to slow down your day.
                        </p>
                    </div>
                    <div className="col-md-4">
                        <h4 className="footer-heading mb-3">Quick Links</h4>
                        <ul className="footer-links">
                            <li><a href="#home">Home</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#menu">Menu</a></li>
                            <li><a href="#gallery">Gallery</a></li>
                            <li><a href="#contact">Reserve a Table</a></li>
                        </ul>
                    </div>
                    <div className="col-md-4">
                        <h4 className="footer-heading mb-3">Get in Touch</h4>
                        <ul className="footer-links">
                            <li>123 Coffee Street, Faisalabad</li>
                            <li>+92 300 1234567</li>
                            <li>hello@toastandbrew.com</li>
                        </ul>
                        <div className="footer-socials mt-3">
                            <a href="#" aria-label='Facebook'>Facebook</a>
                            <a href="#" aria-label='Instagram'>Instagram</a>
                            <a href="#" aria-label='WhatsApp'>WhatsApp</a>
                        </div>
                    </div>
                </div>
                <hr className="footer-divider" />
                <p className="footer-bottom mb-0">
                    © {new Date().getFullYear()} Toast & Brew. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
export default Footer;