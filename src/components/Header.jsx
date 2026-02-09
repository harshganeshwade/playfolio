import React from 'react';

const Header = () => {
    return (
        <header className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center text-[#581c87] pointer-events-none">
            <div className="pointer-events-auto cursor-pointer hover:opacity-80 transition-opacity">
                <img src="/favicon.svg" alt="Logo" className="w-8 h-8 drop-shadow-[0_0_8px_rgba(0,210,255,0.4)]" />
            </div>
            <nav className="pointer-events-auto">
                <ul className="flex space-x-8 text-sm uppercase tracking-widest">
                    <li className="hover:opacity-50 transition-opacity cursor-pointer drop-shadow-sm">Projects</li>
                    <li className="hover:opacity-50 transition-opacity cursor-pointer drop-shadow-sm">About</li>
                    <li className="hover:opacity-50 transition-opacity cursor-pointer drop-shadow-sm">Contact</li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;
