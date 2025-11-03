"use client"

import Link from "next/link"
import { Mail, Phone } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"

export function Footer() {
  const { language } = useLanguage()

  return (
    <footer className="bg-[#3E2723] text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#2A4B2C] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">CF</span>
              </div>
              <span className="text-xl font-bold">Coffee Fika</span>
            </div>
            <p className="text-sm text-gray-300">{getTranslation(language, "footer.brand")}</p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-bold mb-4">{getTranslation(language, "footer.navigation")}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-[#2A4B2C] transition">
                  {getTranslation(language, "nav.home")}
                </Link>
              </li>
              <li>
                <Link href="/catalogo" className="hover:text-[#2A4B2C] transition">
                  {getTranslation(language, "nav.catalog")}
                </Link>
              </li>
              <li>
                <Link href="/proceso" className="hover:text-[#2A4B2C] transition">
                  {getTranslation(language, "nav.process")}
                </Link>
              </li>
              <li>
                <Link href="/nosotros" className="hover:text-[#2A4B2C] transition">
                  {getTranslation(language, "nav.about")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold mb-4">{getTranslation(language, "footer.contact")}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:partners@coffeefika.fi" className="hover:text-[#2A4B2C] transition">
                  partners@coffeefika.fi
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>+358 (Finlandia)</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>+503 (El Salvador)</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-bold mb-4">{getTranslation(language, "footer.hours")}</h3>
            <p className="text-sm text-gray-300">
              Lunes - Viernes
              <br />
              8:00 - 16:00 EET
              <br />
              (Zona horaria Finlandia)
            </p>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
          <p>{getTranslation(language, "footer.copyright")}</p>
        </div>
      </div>
    </footer>
  )
}
