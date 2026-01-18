import React, { createContext, useState, useEffect } from 'react';
import AuthService from '../services/auth.service';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(undefined);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const user = AuthService.getCurrentUser();
        if (user) {
            setCurrentUser(user);
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        const user = await AuthService.login(email, password);
        setCurrentUser(user);
        return user;
    };

    const logout = () => {
        AuthService.logout();
        setCurrentUser(undefined);
    };

    const register = async (name, email, password) => {
        return await AuthService.register(name, email, password);
    };

    return (
        <AuthContext.Provider value={{ currentUser, login, logout, register, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
