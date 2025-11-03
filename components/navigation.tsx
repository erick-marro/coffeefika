"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"
import { LanguageSwitcher } from "./language-switcher"

function NavigationContent() {
  const [isOpen, setIsOpen] = useState(false)
  const { language } = useLanguage()
  const t = (key: string) => getTranslation(language, key)

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-[#E8E6E1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#2A4B2C] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">CF</span>
            </div>
            <span className="text-xl font-bold text-[#3E2723]">Coffee Fika</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-[#3E2723] hover:text-[#2A4B2C] transition">
              {t("nav.home")}
            </Link>
            <Link href="/catalogo" className="text-[#3E2723] hover:text-[#2A4B2C] transition">
              {t("nav.catalog")}
            </Link>
            <Link href="/proceso" className="text-[#3E2723] hover:text-[#2A4B2C] transition">
              {t("nav.process")}
            </Link>
            <Link href="/nosotros" className="text-[#3E2723] hover:text-[#2A4B2C] transition">
              {t("nav.about")}
            </Link>
            <Link
              href="/contacto"
              className="px-6 py-2 bg-[#2A4B2C] text-white rounded-lg hover:bg-[#1E4C7A] transition"
            >
              {t("nav.contact")}
            </Link>
            <LanguageSwitcher />
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-[#3E2723]">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <Link href="/" className="block text-[#3E2723] hover:text-[#2A4B2C]">
              {t("nav.home")}
            </Link>
            <Link href="/catalogo" className="block text-[#3E2723] hover:text-[#2A4B2C]">
              {t("nav.catalog")}
            </Link>
            <Link href="/proceso" className="block text-[#3E2723] hover:text-[#2A4B2C]">
              {t("nav.process")}
            </Link>
            <Link href="/nosotros" className="block text-[#3E2723] hover:text-[#2A4B2C]">
              {t("nav.about")}
            </Link>
            <Link
              href="/contacto"
              className="block w-full px-6 py-2 bg-[#2A4B2C] text-white rounded-lg hover:bg-[#1E4C7A] transition text-center"
            >
              {t("nav.contact")}
            </Link>
            <div className="pt-3 border-t border-[#E8E6E1]">
              <LanguageSwitcher />
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export function Navigation() {
  return <NavigationContent />
}
