import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Book, FileText, GraduationCap } from 'lucide-react';

const Home = () => {
    return (
        <div className="space-y-16 pb-16">
            {/* Hero Section */}
            <section className="relative bg-blue-700 text-white py-20 lg:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-800 to-blue-600 opacity-90"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
                        Your Digital Learning <br className="hidden md:block" /> Resource Hub
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-10">
                        Access thousands of question papers, study notes, and circulars instantly.
                        Designed for students, organized for success.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link
                            to="/library"
                            className="px-8 py-4 bg-white text-blue-700 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors shadow-lg flex items-center justify-center"
                        >
                            Browse Library <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                        <Link
                            to="/courses"
                            className="px-8 py-4 bg-blue-800 bg-opacity-50 border border-blue-400 text-white rounded-lg font-bold text-lg hover:bg-opacity-70 transition-colors flex items-center justify-center"
                        >
                            Explore Courses
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900">Everything You Need</h2>
                    <p className="mt-4 text-lg text-gray-600">Curated resources to help you excel in your studies.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                            <FileText className="h-6 w-6 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Question Papers</h3>
                        <p className="text-gray-600">
                            Previous year question papers organized by department and year to help you prepare for exams.
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                            <Book className="h-6 w-6 text-green-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Study Notes</h3>
                        <p className="text-gray-600">
                            Comprehensive lecture notes and study materials uploaded by expert faculty members.
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                            <GraduationCap className="h-6 w-6 text-purple-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Academic Circulars</h3>
                        <p className="text-gray-600">
                            Stay updated with the latest announcements, schedules, and academic notifications.
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gray-50 py-16">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to start learning?</h2>
                    <Link
                        to="/library"
                        className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                    >
                        Go to Library
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
