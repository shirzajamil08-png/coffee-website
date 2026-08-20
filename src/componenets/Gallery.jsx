import './Gallery.css';
const galleryImages = [
    {
        id: 1,
        src: 'images/Gallery/Photo2.jpg',
        alt: 'Cafe interior seating'
    },
    {
        id: 2,
        src: 'images/Gallery/Photo4.webp',
        alt: 'Latte art close up'
    },
    {
        id: 3,
        src: 'images/Gallery/Photo6.jpg',
        alt: 'Fresh pastries on display'
    },
    {
        id: 4,
        src: 'images/Gallery/Photo7.jpg',
        alt: 'Cafe counter and shelves'
    },
    {
        id: 5,
        src: 'images/Gallery/Photo9.avif',
        alt: 'Outdoor cafe seating'
    },
    {
        id: 6,
        src: 'images/Gallery/Photo10.png',
        alt: 'Coffee beans close up'
    }
]

function Gallery(){
    return(
        <section id="gallery" className="gallery-section" data-aos="fade-up">
            <div className="container">
                <p className="section-label text-center mb-2">Gallery</p>
                <h2 className="gallery-title text-center mb-5">A Glimpse Inside</h2>
                <div className="row g-3">
                    {galleryImages.map((img) => (
                        <div className="col-6 col-md-4" key={img.id}>
                            <div className="gallery-item">
                                <img src={img.src} alt={img.alt} className="gallery-img" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
export default Gallery