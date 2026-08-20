
import './Hero.css';
function Hero(){

    return(
        <section id="home" className="hero-section d-flex align-items-center">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6 text-center pb-lg-0 pb-5 text-lg-start order-2 order-lg-1" data-aos="fade-up-right">
                        <p className="hero-subtitle mb-2">Welcome</p>
                        <h1 className="hero-title mb-3">Toast & Brew</h1>
                        <p className="hero-text mb-4">
                            Freshly brewed coffee, warm toasts, and a cozy corner to slow down your day.
                        </p>
                        <a href="#menu" className="btn btn-hero fw-semibold rounded-pill px-5 py-2">
                            Explore Menu
                        </a>
                    </div>
                    <div className="col-lg-6 order-1 order-lg-2" data-aos="fade-up-left" >
                        <div className="hero-video-frame">
                            <video
                            src="/videos/Hero-bg.mp4"
                            className="hero-video"
                            autoPlay
                            loop
                            muted
                            playsInline
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default Hero;