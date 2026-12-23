import { useState, useEffect, type ReactNode } from 'react';
import { ThemeContext, availableThemes, type ThemeId } from './theme-context';

interface ThemeProviderProps {
    children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
    const [theme, setThemeState] = useState<ThemeId>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('gsoc-theme') as ThemeId | null;
            if (saved && availableThemes.some((t) => t.id === saved)) {
                return saved;
            }
        }
        return 'cyber-neon';
    });

    const setTheme = (newTheme: ThemeId) => {
        setThemeState(newTheme);
        if (typeof window !== 'undefined') {
            localStorage.setItem('gsoc-theme', newTheme);
            document.documentElement.setAttribute('data-theme', newTheme);
        }
    };

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme, availableThemes }}>
            {children}
        </ThemeContext.Provider>
    );
}

export default ThemeProvider;
