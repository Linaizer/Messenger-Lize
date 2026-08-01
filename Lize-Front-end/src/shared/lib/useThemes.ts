import { useEffect, useState } from "react"

export const useThemes = ()=>{
    const [isdark, setIsDark] = useState(()=>{
        return localStorage.getItem('theme') !== 'dark'
    })

    useEffect(()=>{
        document.documentElement.classList.toggle('dark',isdark)
    },[isdark])

    const switchThemes  =()=>{
        const newIsDark = !isdark
        setIsDark(newIsDark)
        localStorage.setItem('theme',newIsDark ? 'dark': 'light')
    }

    return { isDark: isdark, toggleTheme: switchThemes }
}