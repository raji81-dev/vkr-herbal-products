import React from 'react';

export default function ContactPage() {
    return (
        <div className="p-8 bg-gray-100 min-h-screen">
            <h1 className="text-4xl font-bold text-center text-green-700 mb-8">Contact Us</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Contact Form */}
                <div className="bg-white p-6 rounded-xl shadow-lg border border-green-300">
                    <h2 className="text-2xl font-semibold text-green-700 mb-4">Get in Touch</h2>
                    <form className="space-y-4">
                        <input 
                            type="text" 
                            placeholder="Your Name" 
                            className="w-full p-3 border border-green-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" 
                        />
                        <input 
                            type="email" 
                            placeholder="Your Email" 
                            className="w-full p-3 border border-green-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" 
                        />
                        <textarea 
                            placeholder="Your Message" 
                            rows="4" 
                            className="w-full p-3 border border-green-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        ></textarea>
                        <button 
                            type="submit" 
                            className="w-full bg-green-600 text-white py-3 px-6 rounded-xl hover:bg-green-700">
                            Send Message
                        </button>
                    </form>
                </div>

                {/* Contact Information */}
                <div className="bg-white p-6 rounded-xl shadow-lg border border-green-300">
                    <h2 className="text-2xl font-semibold text-green-700 mb-4">Our Details</h2>
                    <p className="text-gray-600 mb-2">📍 VKR Herbal Products, B29 New Market,Thiruvarur, Tamil Nadu</p>
                    <p className="text-gray-600 mb-2">📞 +91 9789405833</p>
                    <p className="text-gray-600 mb-2">📧 contact@vkrherbal.com</p>

                    <h3 className="text-xl font-semibold text-green-700 mt-6">Follow Us</h3>
                    <div className="flex space-x-4 mt-2">
                        <a href="#" className="text-green-600 hover:text-green-800">🌿 Facebook</a>
                        <a href="#" className="text-green-600 hover:text-green-800">📸 Instagram</a>
                        <a href="#" className="text-green-600 hover:text-green-800">🐦 Twitter</a>
                    </div>

                    {/* Map */}
                    <div className="mt-6">
                        <iframe 
                            className="w-full h-48 rounded-lg"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.3208856075645!2d80.2209776148222!3d13.0826807907855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265dd1b91e1c9%3A0x8b7b5d9b28b56e9a!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1615964236742!5m2!1sen!2sin"
                            loading="lazy"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
}
