import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function TimerWidget() {
    return (
        <div className="absolute bottom-8 right-8 pointer-events-auto">
            {/* Rotation Container */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{
                    duration: 1,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatDelay: 5
                }}
                className="relative w-32 h-32"
            >
                {/* Image - Expecting user to place 'timer.png' in public folder */}
                <img
                    src="/timer.png"
                    alt="Timer Character"
                    className="w-full h-full object-contain relative z-10"
                />

                {/* Simulated Sand Wave (Masked to the hourglass center - stylized) */}
                {/* Note: Without the exact SVG separating layers, we place a wave behind or overlaying */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 overflow-hidden rounded-full opacity-50 z-0">
                    <motion.div
                        className="w-[200%] h-[200%] bg-orange-400 absolute top-0"
                        animate={{ x: ["-50%", "0%"] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        style={{
                            borderRadius: '40%',
                            opacity: 0.6
                        }}
                    />
                </div>
            </motion.div>
        </div>
    )
}
