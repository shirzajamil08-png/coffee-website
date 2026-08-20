import { useState } from 'react';
import './Contact.css'

function Contact() {
    const[formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        message: '',
    });

    const[errors, setErrors] = useState({});
    const[submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData((prev) => ({ ...prev, [name]: value}));
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Please enter your name.';
        }

        if (!formData.name.trim()) {
            newErrors.name = 'Please enter your name.';
        }

        if(!formData.email.trim()){
            newErrors.email = 'Please enter your email.';
        }
        else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address.'
        }

        if (!formData.phone.trim()){
            newErrors.phone = 'Please enter your Phone number.';
        }

        if(!formData.date){
            newErrors.date = 'Please select a date.';
        }

        if(!formData.time){
            newErrors.time = 'Please select a time.';
        }

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();

        if (Object.keys(validationErrors).length>0){
            setErrors(validationErrors);
            setSubmitted(false);
            return;
        }

        setErrors({});
        setSubmitted(true);
        console.log('Reservation submitted:', formData);

        setFormData({
            name: '',
            email: '',
            phone: '',
            date: '',
            time: '',
            message: '',
        });
    };
    return(
        <section id="contact" className="contact-section" data-aos="fade-right">
            <div className="container">
                <p className="section-label text-center mb-2">Reserve a Table</p>
                <h2 className="contact-title text-center mb-5">We'd Love to Host You</h2>
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <form className="contact-form" onSubmit={handleSubmit} noValidate>
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label">
                                        Full Name
                                    </label>
                                    <input 
                                        type="text"
                                        name='name'
                                        className={`form-control $ {errors.name ? 'is-invalid' : ''}`} 
                                        value={formData.name}
                                        onChange={handleChange}
                                    />
                                    {errors.name && <p className='error-text'>{errors.name}</p>}
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Email</label>
                                    <input 
                                        type="text" 
                                        name='email'
                                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                        value={FormData.email}
                                        onChange={handleChange}
                                    />
                                    {errors.email && <p className='error-text'>{errors.email}</p>}
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Phone Number</label>
                                    <input 
                                        type="text" 
                                        name='phone'
                                        className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                                        value={FormData.phone}
                                        onChange={handleChange}
                                    />
                                    {errors.phone && <p className='error-text'>{errors.phone}</p>}
                                </div>
                                <div className="col-md-3">
                                    <label className="form-label">Date</label>
                                    <input 
                                        type="date" 
                                        name='date'
                                        className={`form-control ${errors.date ? 'is-invalid' : ''}`}
                                        value={FormData.date}
                                        onChange={handleChange}
                                    />
                                    {errors.date && <p className='error-text'>{errors.date}</p>}
                                </div>
                                <div className="col-md-3">
                                    <label className="form-label">Time</label>
                                    <input 
                                        type="time" 
                                        name='time'
                                        className={`form-control ${errors.time ? 'is-invalid' : ''}`}
                                        value={FormData.time}
                                        onChange={handleChange}
                                    />
                                    {errors.time && <p className='error-text'>{errors.time}</p>}
                                </div>
                                <div className="col-md-12">
                                    <label className="form-label">Special Request (optional)</label>
                                    <textarea
                                        rows="4" 
                                        name='message'
                                        className='form-control'
                                        value={FormData.message}
                                        onChange={handleChange}
                                    ></textarea>
                                </div>
                                <div className="col-12 text-center mt-4">
                                    <button className="btn btn-hero fw-semibold rounded-pill px-5 py-2">
                                        Confirm Reservation
                                    </button>
                                    {submitted && (
                                        <p className="success-text mt-3">
                                            Thank you! Your reservation request has been received.
                                        </p>
                                    )}
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default Contact
