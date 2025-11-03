"use client"

import type React from "react"

import type { Language } from "./i18n"
import { createContext, useContext, useState, useEffect } from "react"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("fi")
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    const saved = localStorage.getItem("language") as Language | null
    if (saved && ["fi", "en", "es"].includes(saved)) {
      setLanguageState(saved)
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("language", lang)
  }

  if (!isClient) {
    return <LanguageContext.Provider value={{ language: "fi", setLanguage }}>{children}</LanguageContext.Provider>
  }

  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (undefined === context) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return context
}
