import React from 'react';
import { motion } from 'framer-motion';

const GalleryItem = ({ title, img, number }) => {
    return (
        <motion.div
            className="relative flex-shrink-0 w-[400px] h-[60vh] bg-gray-200 overflow-hidden cursor-pointer group"
            whileHover={{ scale: 0.98 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
        >
            <div className="absolute inset-0 bg-gray-300 animate-pulse" /> {/* Placeholder for image */}
            {img && <img src={img} alt={title} className="absolute inset-0 w-full h-full object-cover" />}

            <div className="absolute top-4 left-4 text-xs font-mono opacity-50">
                {number}
            </div>

            <div className="absolute bottom-4 left-4 z-10">
                <h2 className="text-2xl font-bold uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                    {title}
                </h2>
            </div>
        </motion.div>
    );
};

export default GalleryItem;
