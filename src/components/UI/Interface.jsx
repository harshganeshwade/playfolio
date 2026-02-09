import { useState } from 'react'
import { useGame } from '../../context/GameContext'

export default function Interface() {
    const { teleport, triggerJump } = useGame()
    const [menuOpen, setMenuOpen] = useState(false)

    // Coordinates based on GalleryRoom.jsx ArtFrame positions
    const sections = [
        { label: "Overview", pos: [-5, 2, -5] },
        { label: "Project Experience", pos: [5, 2, -5] },
        { label: "Competencies", pos: [-6, 2, -5] },
        { label: "Certifications", pos: [-6, 2, 0] },
        { label: "Education", pos: [-6, 2, 5] },
        { label: "Achievements", pos: [6, 2, -5] },
        { label: "Professional Experience", pos: [6, 2, 0] },
        { label: "Technical Proficiency", pos: [6, 2, 5] },
    ]

    const handleTeleport = (pos) => {
        teleport(pos)
        setMenuOpen(false)
    }

    return <div className="fixed top-0 left-0 w-full h-full pointer-events-none font-mono text-primary z-50">


        {/* Controls Hint - Hidden on mobile */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:flex gap-4 text-xs opacity-50 uppercase tracking-widest transition-opacity duration-300" style={{ opacity: menuOpen ? 0 : 1 }}>
            <div className="flex flex-col items-center">
                <div className="border border-black px-2 py-1 mb-1">WASD</div>
                <span>Move</span>
            </div>
            <div className="flex flex-col items-center">
                <div className="border border-black px-2 py-1 mb-1">Space</div>
                <span>Jump</span>
            </div>
        </div>

        {/* Mobile Jump Button */}
        <div
            className="absolute bottom-10 right-10 md:hidden pointer-events-auto transition-opacity duration-300"
            style={{ opacity: menuOpen ? 0 : 1 }}
        >
            <button
                onPointerDown={triggerJump}
                className="w-16 h-16 bg-black/20 border-2 border-black/40 rounded-full flex items-center justify-center text-xs uppercase tracking-widest backdrop-blur-sm active:bg-black/40 active:scale-95 transition-all"
            >
                Jump
            </button>
        </div>

        {/* Menu Toggle */}
        <div
            onClick={() => setMenuOpen(!menuOpen)}
            className="absolute top-8 right-8 z-50 text-xs uppercase tracking-widest cursor-pointer pointer-events-auto hover:opacity-50 transition-opacity mix-blend-difference text-white"
        >
            {menuOpen ? "Close" : "Menu"}
        </div>

        {/* Menu Overlay */}
        <div
            className={`absolute inset-0 bg-black/95 backdrop-blur-sm transition-transform duration-500 ease-in-out pointer-events-auto flex items-center justify-center ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
            <div className="flex flex-col gap-6 text-center">
                <h2 className="text-white text-2xl uppercase tracking-[0.2em] mb-8 border-b border-white/20 pb-4">
                    Navigation
                </h2>
                {sections.map((section, index) => (
                    <button
                        key={index}
                        onClick={() => handleTeleport(section.pos)}
                        className="text-white/70 hover:text-white text-xl md:text-3xl uppercase tracking-widest transition-all hover:scale-110"
                    >
                        {section.label}
                    </button>
                ))}
            </div>
        </div>
    </div>
}
