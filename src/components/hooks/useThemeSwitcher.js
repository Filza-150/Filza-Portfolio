
import { useEffect, useState } from 'react'

const useThemeSwitcher = () => {

    const preferDarkQuery = '(prefers-color-scheme: dark)'
    const [mode, setMode] = useState('')

    // First: Check user's saved preference or system preference
    useEffect(() => {

        const mediaQuery = window.matchMedia(preferDarkQuery)

        const userPref = localStorage.getItem('theme')

        const initialMode = userPref
            ? userPref
            : mediaQuery.matches ? 'dark' : 'light'

        setMode(initialMode)

        // Listen for system theme changes if user has no saved preference
        const handleChange = (event) => {
            if (!localStorage.getItem('theme')) {
                setMode(event.matches ? 'dark' : 'light')
            }
        }

        mediaQuery.addEventListener('change', handleChange)

        return () => {
            mediaQuery.removeEventListener('change', handleChange)
        }

    }, [])

    // Second: Apply theme and save it
    useEffect(() => {

        if (!mode) return

        if (mode === 'dark') {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }

        localStorage.setItem('theme', mode)

    }, [mode])

    return [mode, setMode]
}

export default useThemeSwitcher
