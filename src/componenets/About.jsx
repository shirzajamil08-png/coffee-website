import './About.css'

function About () {
    return(
        <section id="about" className="about-section">
            <div className="container">
                <div className="row align-items-center gy-5">
                    <div className="col-lg-6" data-aos="fade-right">
                        <div className="about-image-frame">
                            <img src="/images/about-cafe.jpg" alt="Inside Toast & Brew cafe" className="about-img" />
                        </div>
                    </div>
                    <div className="col-lg-6" data-aos="fade-left">
                        <p className="section-label mb-2">Our Story</p>
                        <h2 className="about-title mb-4">A Cozy Corner Built on Good Coffee.</h2>
                        <p className="about-text mb-3">Toast & Brew started with a simple idea: a warm place where good coffee meets honest food. Every cup is brewed with care, and every dish is made fresh, so you always feel at home the moment you walk in.</p>
                        <p className="about-text mb-4">
                            From the wooden tables to the soft morning light through the windows, every corner of our cafe is designed to  make you slow down, breathe, and enjoy the moment.
                        </p>
                    </div>
                </div>
                <div className="row text-center mt-5 pt-4 gy-4">
                    <div className="col-md-4">
                        <div className="about-feature">
                            <h3 className="about-feature-title">Fresh Roasted Daily</h3>
                            <p className="about-feature-text">
                                Our beans are roasted in small batches every morning for the freshest flavor.
                            </p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="about-feature">
                            <h3 className="about-feature-title">Cozy Environment</h3>
                            <p className="about-feature-text">
                                A warm, relaxed space designed for slow mornings and good conversations.
                            </p>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="about-feature">
                            <h3 className="about-feature-title">Homemade Recipes</h3>
                            <p className="about-feature-text">
                                Every dish on our menu is made from scratch with quality ingredients.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default About