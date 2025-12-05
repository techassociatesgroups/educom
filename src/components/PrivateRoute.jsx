import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const PrivateRoute = ({ children }) => {
    const { currentUser } = useAuth();

    if (!currentUser) {
        return <Navigate to="/login" />;
    }

    // Enforce specific admin email
    if (currentUser.email !== 'admin@gmail.com') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center p-8 bg-white rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h2>
                    <p className="text-gray-600 mb-6">You do not have permission to view this page.</p>
                    <a href="/" className="text-blue-600 hover:text-blue-800 font-medium">Return to Home</a>
                </div>
            </div>
        );
    }

    return children;
};

export default PrivateRoute;
