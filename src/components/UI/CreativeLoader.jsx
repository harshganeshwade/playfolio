import React, { useEffect, useState } from 'react';

export default function CreativeLoader({ progress = 0 }) {
    const [text, setText] = useState('');
    const fullText = "INITIALIZING ARCHITECTURE //";

    // Matrix rain effect characters
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%&";
    const [randomString, setRandomString] = useState('');

    useEffect(() => {
        let currentIndex = 0;
        const interval = setInterval(() => {
            if (currentIndex <= fullText.length) {
                setText(fullText.slice(0, currentIndex));
                currentIndex++;
            } else {
                clearInterval(interval);
            }
        }, 50);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            let str = '';
            for (let i = 0; i < 8; i++) str += chars[Math.floor(Math.random() * chars.length)];
            setRandomString(str);
        }, 80);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0a0a] text-white font-mono overflow-hidden">
            {/* Background Grid Slices */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-px h-full bg-green-500"></div>
                <div className="absolute top-0 right-1/4 w-px h-full bg-green-500"></div>
                <div className="absolute top-1/3 left-0 w-full h-px bg-green-500"></div>
                <div className="absolute bottom-1/3 left-0 w-full h-px bg-green-500"></div>
            </div>

            {/* Central Content */}
            <div className="relative z-10 flex flex-col items-center gap-8">
                {/* Logo / Icon Placeholder - Animated Hexagon */}
                <div className="relative w-24 h-24">
                    <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_3s_linear_infinite]">
                        <polygon points="50 5, 95 25, 95 75, 50 95, 5 75, 5 25"
                            fill="none"
                            stroke="#22c55e"
                            strokeWidth="2"
                            strokeDasharray="300"
                            strokeDashoffset={300 - (progress * 3)}
                            className="transition-all duration-300 ease-out"
                        />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-green-500 font-bold text-xl">
                        {Math.floor(progress)}%
                    </div>
                </div>

                {/* Text Glitch Effect */}
                <div className="text-sm tracking-[0.2em] text-green-400 h-6">
                    {text}<span className="animate-pulse">_</span>
                </div>

                {/* Loading Bar */}
                <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)] transition-all duration-300 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {/* Corner Data */}
            <div className="absolute bottom-8 right-8 text-xs text-green-500/50 text-right">
                <div>SYSTEM STATUS: ONLINE</div>
                <div>SECURE CONNECTION: YES</div>
                <div>DATA STREAM: {randomString}</div>
            </div>

            <div className="absolute top-8 left-8 text-xs text-green-500/50">
                <div>TARGET: PORTFOLIO_V2</div>
                <div>USER: GUEST</div>
            </div>
        </div>
    );
}
