'use client';

import React, { useState, useEffect } from 'react';

const useUserScrollProgress = () => {
    const [completion, setCompletion] = useState(0);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        const updateScrollProgress = () => {
            const currentProgress = window.scrollY;
            const scrollHeight = document.body.scrollHeight - window.innerHeight;

            if (scrollHeight) {
                setCompletion(Number((currentProgress / scrollHeight).toFixed(2) * 100));
            }
        };

        window.addEventListener('scroll', updateScrollProgress);

        return () => window.removeEventListener('scroll', updateScrollProgress);
    }, []);

    return completion;
};

export default useUserScrollProgress;