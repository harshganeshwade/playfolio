import React, { useRef } from "react";
import { motion, useTransform, useScroll } from "framer-motion";

const HorizontalScroll = ({ children }) => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);

    return (
        <div ref={targetRef} className="relative h-[300vh] bg-[#f0f0f0]">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <motion.div style={{ x }} className="flex gap-20 pl-20 pr-20">
                    {children}
                </motion.div>
            </div>
        </div>
    );
};

export default HorizontalScroll;
