"use client";

import React, { useEffect, useState } from 'react';

export function ClientIcon({ children }: { children: React.ReactNode }) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        // Return a placeholder of the same size if possible to avoid layout shift
        // Or just null if we don't care about the tiny shift for icons
        return <div className="w-full h-full" style={{ visibility: 'hidden' }} />;
    }

    return <>{children}</>;
}
