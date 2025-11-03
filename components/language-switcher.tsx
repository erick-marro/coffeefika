"use client"

import { useLanguage } from "@/lib/language-context"
import { languages } from "@/lib/i18n"
import { ChevronDown } from "lucide-react"
import { useState } from "react"

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-[#F5F1E8] transition"
      >
        <span className="text-lg">{languages[language].flag}</span>
        <span className="text-sm font-semibold text-[#3E2723]">{languages[language].name}</span>
        <ChevronDown size={16} className="text-[#3E2723]" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-white border border-[#E8E6E1] rounded-lg shadow-lg z-50">
          {Object.entries(languages).map(([code, lang]) => (
            <button
              key={code}
              onClick={() => {
                setLanguage(code as keyof typeof languages)
                setIsOpen(false)
              }}
              className={`w-full text-left px-4 py-3 hover:bg-[#F5F1E8] transition flex items-center gap-2 ${
                language === code ? "bg-[#F5F1E8] font-semibold" : ""
              }`}
            >
              <span className="text-lg">{lang.flag}</span>
              <span className="text-[#3E2723]">{lang.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
