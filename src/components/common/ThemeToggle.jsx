import { useState, useEffect } from 'react'
import { Moon, Sun } from 'lucide-react'

const ThemeToggle = () => {
    // Initialize theme from localStorage or system preference
    const [theme, setTheme] = useState(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('lifeos-theme')
            // Default to dark if no match
            if (!saved) return 'dark'
            return saved
        }
        return 'dark'
    })

    useEffect(() => {
        const root = window.document.documentElement

        // Remove both potentials to avoid conflict
        root.classList.remove('light', 'dark')
        root.classList.add(theme)

        // Save preference
        localStorage.setItem('lifeos-theme', theme)
    }, [theme])

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark')
    }

    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-secondary/50 hover:bg-secondary text-foreground transition-all duration-300 hover:rotate-12"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
            {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
    )
}

export default ThemeToggle
