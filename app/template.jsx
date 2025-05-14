'use client';

import {motion} from "framer-motion";

// hooks
import useScrollProgress from "@/hooks/userScrollProgress";

// variants
const variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
};

const Template = ({ children }) => {
    const completion = useScrollProgress();
    return(
        <>
            <motion.main
                variants={variants}
                initial="hidden"
                animate="visible"
                transition={{ type: 'linear', delay: 0.2, duration: 0.4 }}
            >
                {children}
            </motion.main>

            <span
                style={{ transform: `translateY(${completion ? completion - 100 : 0}%)` }}
                className="fixed z-60 bg-primary w-1 top-0 right-0 bottom-0 transition-all duration-700"
            ></span>
            <div className='h-[4000px]'></div>
        </>
    );
};

export default Template