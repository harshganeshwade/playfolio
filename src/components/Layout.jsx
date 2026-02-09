import React from 'react';
import Header from './Header';

const Layout = ({ children }) => {
    return (
        <div className="antialiased text-primary bg-[#f0f0f0]">
            <Header />
            <main className="w-full">
                {children}
            </main>
        </div>
    );
};

export default Layout;
