import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { db } from '../firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { Search, Filter, FileText, Download, Calendar } from 'lucide-react';

const Library = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedDepartment, setSelectedDepartment] = useState(searchParams.get('department') || 'All');
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch documents
    useEffect(() => {
        const fetchDocuments = async () => {
            try {
                const q = query(collection(db, 'documents'), orderBy('createdAt', 'desc'));
                const querySnapshot = await getDocs(q);
                const docs = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data(),
                    // Convert Firestore Timestamp to readable date
                    date: doc.data().createdAt?.toDate().toLocaleDateString() || 'N/A'
                }));
                setDocuments(docs);
            } catch (error) {
                console.error("Error fetching documents: ", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDocuments();
    }, []);

    // Update URL when department filter changes
    useEffect(() => {
        if (selectedDepartment !== 'All') {
            setSearchParams({ department: selectedDepartment });
        } else {
            setSearchParams({});
        }
    }, [selectedDepartment, setSearchParams]);

    // Filter logic
    const filteredDocs = documents.filter(doc => {
        const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || doc.category === selectedCategory;
        const matchesDepartment = selectedDepartment === 'All' || doc.department === selectedDepartment;
        return matchesSearch && matchesCategory && matchesDepartment;
    });

    const categories = ['All', 'Question Paper', 'Notes', 'Circular'];
    const departments = ['All', 'Computer Science', 'Science', 'Mathematics', 'English Literature', 'History', 'General'];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Document Library</h1>
                    <p className="text-gray-600 mt-1">Browse and download educational resources.</p>
                </div>

                {/* Search Bar */}
                <div className="relative w-full md:w-96">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="Search documents..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-8">
                <div className="flex flex-col md:flex-row gap-4 items-center">
                    <div className="flex items-center text-gray-700 font-medium">
                        <Filter className="h-5 w-5 mr-2" /> Filters:
                    </div>

                    <select
                        className="block w-full md:w-auto pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>

                    <select
                        className="block w-full md:w-auto pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                        value={selectedDepartment}
                        onChange={(e) => setSelectedDepartment(e.target.value)}
                    >
                        {departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
                    </select>
                </div>
            </div>

            {/* Results */}
            {loading ? (
                <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-500">Loading documents...</p>
                </div>
            ) : filteredDocs.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredDocs.map((doc) => (
                        <div key={doc.id} className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`p-2 rounded-lg ${doc.category === 'Question Paper' ? 'bg-blue-100 text-blue-600' :
                                        doc.category === 'Notes' ? 'bg-green-100 text-green-600' :
                                            'bg-purple-100 text-purple-600'
                                    }`}>
                                    <FileText className="h-6 w-6" />
                                </div>
                                <span className="text-xs font-medium px-2.5 py-0.5 rounded bg-gray-100 text-gray-800">
                                    {doc.year}
                                </span>
                            </div>

                            <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{doc.title}</h3>

                            <div className="mt-auto space-y-3">
                                <div className="flex items-center text-sm text-gray-500">
                                    <span className="font-medium text-gray-700 mr-2">{doc.department}</span>
                                </div>
                                <div className="flex items-center text-sm text-gray-400">
                                    <Calendar className="h-4 w-4 mr-1" /> {doc.date}
                                </div>

                                <a
                                    href={doc.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full mt-4 flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                >
                                    <Download className="h-4 w-4 mr-2" /> Download PDF
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-12">
                    <FileText className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No documents found</h3>
                    <p className="mt-1 text-sm text-gray-500">Try adjusting your search or filters.</p>
                </div>
            )}
        </div>
    );
};

export default Library;
