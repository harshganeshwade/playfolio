import { useEffect, useState } from 'react'
import { useGame } from '../../context/GameContext'
import { motion, AnimatePresence } from 'framer-motion'

const getQuote = (title) => {
    const quotes = {
        "Overview": "The best way to predict the future is to invent it. – Alan Kay",
        "Project Experience": "Talk is cheap. Show me the code. – Linus Torvalds",
        "Competencies": "Skill is the unified force of experience, intellect and passion. – John Ruskin",
        "Certifications": "An investment in knowledge pays the best interest. – Benjamin Franklin",
        "Education": "The roots of education are bitter, but the fruit is sweet. – Aristotle",
        "Achievements": "Success is the sum of small efforts, repeated day in and day out. – Robert Collier",
        "Professional Exp": "Experience is the teacher of all things. – Julius Caesar",
        "Tech Proficiency": "Any sufficiently advanced technology is indistinguishable from magic. – Arthur C. Clarke"
    }
    return quotes[title] || "Simplicity is the ultimate sophistication."
}

const SocialButton = ({ icon, url }) => (
    <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white hover:bg-gray-800 transition-all border border-black/10 shadow-sm"
    >
        {icon}
    </a>
)

export default function DetailView() {
    const { activeItem, closeDetail, triggerReset } = useGame()
    const [isLoading, setIsLoading] = useState(false)
    const [showContent, setShowContent] = useState(false)

    useEffect(() => {
        if (activeItem) {
            setIsLoading(true)
            setShowContent(false)

            // Simulate loading
            const timer = setTimeout(() => {
                setIsLoading(false)
                setShowContent(true)
            }, 2500)

            return () => clearTimeout(timer)
        }
    }, [activeItem])

    const handleHome = () => {
        triggerReset()
        closeDetail()
    }

    if (!activeItem) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/95 text-black font-sans p-8 md:p-16">

            {/* Loading Screen */}
            <AnimatePresence>
                {isLoading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex flex-col items-center justify-center bg-white z-50"
                    >
                        <div className="text-2xl font-bold tracking-widest animate-pulse">
                            ACCESSING {activeItem.title}...
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Content */}
            {showContent && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl w-full h-full flex flex-col relative"
                >
                    {/* Header */}
                    <div className="flex justify-between items-end border-b-2 border-black pb-4 mb-8">
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase">{activeItem.title}</h2>
                        <div className="text-right hidden md:block">
                            <p className="text-sm opacity-50 tracking-widest">HARSH GANESHWADE</p>
                            <p className="text-xs opacity-30">PORTFOLIO 2026</p>
                        </div>
                    </div>

                    <div className="flex-grow overflow-auto pr-4 custom-scrollbar">
                        <div className="whitespace-pre-line text-lg md:text-xl leading-relaxed font-light">
                            {activeItem.content}
                        </div>

                        {/* Social Buttons for Overview */}
                        {activeItem.title === "Overview" && (
                            <div className="mt-8 flex gap-6 p-4 bg-gray-50 rounded-lg border border-gray-100 items-center justify-center md:justify-start">
                                <p className="text-xs uppercase tracking-widest opacity-50 font-bold">Connect:</p>
                                <div className="flex gap-4">
                                    <SocialButton
                                        url="https://www.instagram.com/harry_80.08"
                                        icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>}
                                    />
                                    <SocialButton
                                        url="https://github.com/harshganeshwade"
                                        icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>}
                                    />
                                    <SocialButton
                                        url="https://www.linkedin.com/in/harsh-ganeshwade"
                                        icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>}
                                    />
                                </div>
                            </div>
                        )}

                        {/* Dynamic Styling based on type could go here */}
                        <div className="mt-8 p-4 bg-gray-100 rounded-lg border-l-4 border-black">
                            <p className="text-sm italic opacity-70">
                                "{getQuote(activeItem.title)}"
                            </p>
                        </div>
                    </div>

                    {/* Navigation Footer */}
                    <div className="mt-8 flex justify-between items-center pt-8 border-t border-gray-200">
                        <button
                            onClick={handleHome}
                            className="px-6 py-3 bg-black text-white hover:bg-gray-800 transition-colors uppercase tracking-widest text-sm font-bold flex items-center gap-2"
                        >
                            <span>⌂</span> Home
                        </button>

                        <button
                            onClick={closeDetail}
                            className="px-6 py-3 border-2 border-black hover:bg-black hover:text-white transition-all uppercase tracking-widest text-sm font-bold"
                        >
                            Back to Gallery
                        </button>
                    </div>
                </motion.div>
            )}
        </div>
    )
}
