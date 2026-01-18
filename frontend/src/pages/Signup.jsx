import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await register(name, email, password);
            navigate('/login');
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Failed to register.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="px-8 py-6 mt-4 text-left bg-white shadow-lg rounded-lg max-w-md w-full">
                <h3 className="text-2xl font-bold text-center text-gray-800">Create Account</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mt-4">
                        <div>
                            <label className="block text-gray-700">Name</label>
                            <input type="text" placeholder="Name"
                                className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
                                value={name} onChange={(e) => setName(e.target.value)} required />
                        </div>
                        <div className="mt-4">
                            <label className="block text-gray-700">Email</label>
                            <input type="email" placeholder="Email"
                                className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
                                value={email} onChange={(e) => setEmail(e.target.value)} required />
                        </div>
                        <div className="mt-4">
                            <label className="block text-gray-700">Password</label>
                            <input type="password" placeholder="Password"
                                className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-600"
                                value={password} onChange={(e) => setPassword(e.target.value)} required />
                        </div>
                        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                        <div className="flex items-baseline justify-between mt-6">
                            <button className="px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 w-full">Sign Up</button>
                        </div>
                        <div className="mt-4 text-center">
                            <Link to="/login" className="text-sm text-blue-600 hover:underline">Already have an account? Login</Link>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Signup;
