import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db, storage } from '../firebase';
import { collection, addDoc, deleteDoc, doc, onSnapshot, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { Upload, FileText, Trash2, LogOut, CheckCircle, AlertCircle } from 'lucide-react';

const AdminDashboard = () => {
    const { logout } = useAuth();
    const [uploading, setUploading] = useState(false);
    const [file, setFile] = useState(null);
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('Question Paper');
    const [department, setDepartment] = useState('Computer Science');
    const [year, setYear] = useState(new Date().getFullYear().toString());
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [documents, setDocuments] = useState([]);

    // Fetch documents in real-time
    useEffect(() => {
        const q = query(collection(db, 'documents'), orderBy('createdAt', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const docs = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setDocuments(docs);
        });

        return () => unsubscribe();
    }, []);

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) return;

        setUploading(true);
        setErrorMessage('');
        setSuccessMessage('');

        try {
            // 1. Create a reference to the file in Firebase Storage
            const storageRef = ref(storage, `pdfs/${Date.now()}_${file.name}`);

            // 2. Upload the file
            const snapshot = await uploadBytes(storageRef, file);

            // 3. Get the download URL
            const url = await getDownloadURL(snapshot.ref);

            // 4. Save metadata to Firestore
            await addDoc(collection(db, 'documents'), {
                title,
                category,
                department,
                year,
                url,
                fileName: file.name,
                storagePath: snapshot.ref.fullPath,
                createdAt: serverTimestamp()
            });

            setSuccessMessage('File uploaded successfully!');

            // Reset form
            setFile(null);
            setTitle('');
            // Reset file input manually
            document.getElementById('file-upload').value = '';

            setTimeout(() => setSuccessMessage(''), 3000);

        } catch (error) {
            console.error("Error uploading document: ", error);
            if (error.code === 'storage/unauthorized') {
                setErrorMessage('Permission denied. Please check your account permissions.');
            } else if (error.message.includes('CORS') || error.code === 'storage/retry-limit-exceeded') {
                setErrorMessage('Network error (CORS). Please check the MANUAL_FIX_REQUIRED.md file in the project root.');
            } else {
                setErrorMessage('Failed to upload document. ' + error.message);
            }
        }

        setUploading(false);
    };

    const handleDelete = async (docId, storagePath) => {
        if (window.confirm('Are you sure you want to delete this document?')) {
            try {
                // 1. Delete from Firestore
                await deleteDoc(doc(db, 'documents', docId));

                // 2. Delete from Storage (if path exists)
                if (storagePath) {
                    const fileRef = ref(storage, storagePath);
                    await deleteObject(fileRef);
                }
            } catch (error) {
                console.error("Error deleting document: ", error);
                alert("Failed to delete document.");
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
                        </div>
                        <div className="flex items-center">
                            <button
                                onClick={handleLogout}
                                className="flex items-center text-gray-600 hover:text-red-600 transition-colors"
                            >
                                <LogOut className="h-5 w-5 mr-2" /> Logout
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Upload Form */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                                <Upload className="h-5 w-5 mr-2 text-blue-600" /> Upload New Document
                            </h2>

                            {successMessage && (
                                <div className="mb-4 p-3 bg-green-50 text-green-700 rounded-md flex items-center text-sm">
                                    <CheckCircle className="h-4 w-4 mr-2" /> {successMessage}
                                </div>
                            )}

                            {errorMessage && (
                                <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-md flex items-center text-sm">
                                    <AlertCircle className="h-4 w-4 mr-2" /> {errorMessage}
                                </div>
                            )}

                            <form onSubmit={handleUpload} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Document Title</label>
                                    <input
                                        type="text"
                                        required
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Category</label>
                                    <select
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                    >
                                        <option>Question Paper</option>
                                        <option>Notes</option>
                                        <option>Circular</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Department</label>
                                    <select
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        value={department}
                                        onChange={(e) => setDepartment(e.target.value)}
                                    >
                                        <option>Computer Science</option>
                                        <option>Science</option>
                                        <option>Mathematics</option>
                                        <option>English Literature</option>
                                        <option>History</option>
                                        <option>General</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Year</label>
                                    <input
                                        type="text"
                                        required
                                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                        value={year}
                                        onChange={(e) => setYear(e.target.value)}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700">PDF File</label>
                                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:border-blue-500 transition-colors">
                                        <div className="space-y-1 text-center">
                                            <FileText className="mx-auto h-12 w-12 text-gray-400" />
                                            <div className="flex text-sm text-gray-600">
                                                <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500">
                                                    <span>Upload a file</span>
                                                    <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".pdf" onChange={handleFileChange} required />
                                                </label>
                                                <p className="pl-1">or drag and drop</p>
                                            </div>
                                            <p className="text-xs text-gray-500">PDF up to 10MB</p>
                                            {file && <p className="text-sm text-blue-600 font-medium mt-2">{file.name}</p>}
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={uploading}
                                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                                >
                                    {uploading ? 'Uploading...' : 'Upload Document'}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Manage Files */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-200">
                                <h2 className="text-lg font-bold text-gray-900">Manage Documents</h2>
                            </div>
                            <ul className="divide-y divide-gray-200 max-h-[600px] overflow-y-auto">
                                {documents.map((doc) => (
                                    <li key={doc.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                                    <FileText className="h-5 w-5 text-blue-600" />
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-gray-900">{doc.title}</div>
                                                    <div className="text-sm text-gray-500">
                                                        {doc.category} • {doc.department} • {doc.year}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <a
                                                    href={doc.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-blue-600 hover:text-blue-900 text-sm font-medium mr-2"
                                                >
                                                    View
                                                </a>
                                                <button
                                                    onClick={() => handleDelete(doc.id, doc.storagePath)}
                                                    className="text-red-600 hover:text-red-900 p-2 rounded-full hover:bg-red-50 transition-colors"
                                                >
                                                    <Trash2 className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                                {documents.length === 0 && (
                                    <li className="px-6 py-12 text-center text-gray-500">
                                        No documents uploaded yet.
                                    </li>
                                )}
                            </ul>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
