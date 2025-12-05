import React from 'react';
import { Link } from 'react-router-dom';
import { Code, Beaker, Calculator, BookOpen, PenTool, Globe } from 'lucide-react';

const departments = [
    {
        id: 'cs',
        name: 'Computer Science',
        icon: Code,
        description: 'Programming, Algorithms, AI, and Software Engineering resources.',
        color: 'bg-blue-100 text-blue-600',
    },
    {
        id: 'science',
        name: 'Science',
        icon: Beaker,
        description: 'Physics, Chemistry, and Biology study materials and lab manuals.',
        color: 'bg-green-100 text-green-600',
    },
    {
        id: 'math',
        name: 'Mathematics',
        icon: Calculator,
        description: 'Calculus, Algebra, Statistics, and other mathematical resources.',
        color: 'bg-red-100 text-red-600',
    },
    {
        id: 'english',
        name: 'English Literature',
        icon: BookOpen,
        description: 'Classic literature, poetry, and language study guides.',
        color: 'bg-yellow-100 text-yellow-600',
    },
    {
        id: 'arts',
        name: 'Fine Arts',
        icon: PenTool,
        description: 'History of Art, design principles, and creative resources.',
        color: 'bg-purple-100 text-purple-600',
    },
    {
        id: 'history',
        name: 'History',
        icon: Globe,
        description: 'World history, ancient civilizations, and political science.',
        color: 'bg-orange-100 text-orange-600',
    },
];

const Courses = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Browse by Department</h1>
                <p className="text-xl text-gray-600">Select a department to view available resources.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {departments.map((dept) => (
                    <Link
                        key={dept.id}
                        to={`/library?department=${dept.name}`}
                        className="group block bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all hover:-translate-y-1"
                    >
                        <div className={`w-14 h-14 rounded-lg flex items-center justify-center mb-4 ${dept.color}`}>
                            <dept.icon className="h-8 w-8" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                            {dept.name}
                        </h3>
                        <p className="text-gray-600">
                            {dept.description}
                        </p>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Courses;
