import { useState } from "react";
import './Menu.css';

const menuItems = [
    {
        id: 1,
        category: 'Coffee',
        name: 'Cappuccino',
        description: 'Rich espresso topped with steamed milk foam.',
        price: '$4.50',
        image: '/images/cappocino.avif',
    },
    {
        id: 2,
        category: 'Coffee',
        name: 'Caramel Latte',
        description: 'Smooth espresso with milk and caramel  drizzle.',
        price: '$5.00',
        image: '/images/caramel-latte.webp'
    },
    {
        id: 3,
        category: 'Fast Food',
        name: 'Grilled Sandwich',
        description: 'Toasted bread with cheese, veggies, and sauce.',
        price: '$6.50',
        image: '/images/sandwich.png'
    },
    {
        id: 4,
        category: 'Fast Food',
        name: 'Loaded Fries',
        description: 'Crispy fries topped with cheese and herbs.',
        price: '$5.50',
        image: '/images/fries.jpg'
    },
    {
        id: 5,
        category: 'Desserts',
        name: 'Chocolate Brownie',
        description: 'Warm fudgy brownie served with a scoop of ice cream.',
        price: '$4.00',
        image: '/images/brownie.jpg'
    },
    {
        id: 6,
        category: 'Desserts',
        name: 'Cheesecake Slice',
        description: 'Creamy classic cheesecake with a biscuit base.',
        price: '$5.50',
        image: 'images/cheese-cake.jpg'
    },
    {
        id: 7,
        category: 'Beverages',
        name: 'Fresh Lemonade',
        description: 'Chilled lemonade with a hint of mint',
        price: '$3.50',
        image: 'images/lemonade.jpg'
    },
    {
        id: 8,
        category: 'Beverages',
        name: 'Iced Tea',
        description: 'Refreshing chilled tea served over ice.',
        price: '$3.00',
        image: '/images/ice-tea.jpg'
    },
    {
        id: 9,
        category: 'Specials',
        name: "Chef's Toast Platter",
        description: 'Our signature toast served with eggs and avocado.',
        price: '$7.50',
        image: '/images/toast-platter.webp'
    },
];

const categories = ['All' , 'Coffee', 'Fast Food', 'Desserts', 'Beverages', 'Specials'];

function Menu() {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredItems =
        activeCategory === 'All'
        ? menuItems
        : menuItems.filter((item) => item.category === activeCategory);

    return(
        <section id="menu" className="menu-section" data-aos="fade-up">
            <div className="container">
                <p className="section-label text-center mb-2">Our Menu</p>
                <h2 className="menu-title text-center mb-5">What We Serve</h2>
                <div className="menu-filters text-center mb-5">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            className={`menu-filter-btn ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => 
                                setActiveCategory(cat)
                            }
                        >
                            {cat}
                        </button>
                    ))}
                </div>
                <div className="row g-4">
                    {filteredItems.map((item) => (
                        <div className="col-md-6 col-lg-4" key={item.id}>
                            <div className="menu-card">
                                <div className="menu-card-image">
                                    <img src={item.image} alt={item.name} className="menu-card-images" />
                                </div>
                                <div className="menu-card-body">
                                    <div className="menu-card-header">
                                        <h3 className="menu-card-name">{item.name}</h3>
                                        <span className="menu-card-price">{item.price}</span>
                                    </div>
                                    <p className="menu-card-desc">{item.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Menu;