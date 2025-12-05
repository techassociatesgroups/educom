import React from 'react';
import { Users, Target, Shield } from 'lucide-react';

const About = () => {
    return (
        <div className="bg-white">
            {/* Header */}
            <div className="bg-gray-50 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">About EduLib</h1>
                    <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
                        We are dedicated to providing students with easy access to quality educational resources.
                    </p>
                </div>
            </div>

            {/* Mission Section */}
            <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
                        <p className="text-lg text-gray-600 mb-6">
                            Our mission is to democratize education by making study materials accessible to everyone.
                            We believe that every student deserves access to high-quality resources regardless of their location or background.
                        </p>
                        <p className="text-lg text-gray-600">
                            EduLib serves as a central repository for question papers, notes, and academic circulars,
                            helping students prepare better and stay informed.
                        </p>
                    </div>
                    <div className="bg-blue-50 p-8 rounded-2xl">
                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Students studying"
                            className="rounded-xl shadow-lg w-full h-64 object-cover"
                        />
                    </div>
                </div>
            </div>

            {/* Values Section */}
            <div className="bg-gray-50 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900">Core Values</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Target className="h-8 w-8 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Accessibility</h3>
                            <p className="text-gray-600">Making resources available 24/7 to students everywhere.</p>
                        </div>
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Users className="h-8 w-8 text-green-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Community</h3>
                            <p className="text-gray-600">Fostering a community of learning and sharing.</p>
                        </div>
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Shield className="h-8 w-8 text-purple-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Integrity</h3>
                            <p className="text-gray-600">Ensuring the authenticity and quality of all materials.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
