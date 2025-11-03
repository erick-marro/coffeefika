"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowRight, CheckCircle, TrendingUp, Truck } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"

export default function Home() {
  const { language } = useLanguage()

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-[#F5F1E8] to-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Hero Text */}
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl font-bold text-[#3E2723] leading-tight">
                  {getTranslation(language, "home.title")}
                </h1>
                <p className="text-lg text-[#3E2723]/70">{getTranslation(language, "home.description")}</p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link
                    href="/catalogo"
                    className="inline-flex items-center justify-center px-8 py-3 bg-[#2A4B2C] text-white rounded-lg hover:bg-[#1E4C7A] transition font-semibold gap-2"
                  >
                    {getTranslation(language, "home.ctaBrowse")}
                    <ArrowRight size={20} />
                  </Link>
                  <Link
                    href="/contacto"
                    className="inline-flex items-center justify-center px-8 py-3 border-2 border-[#2A4B2C] text-[#2A4B2C] rounded-lg hover:bg-[#2A4B2C]/5 transition font-semibold"
                  >
                    {getTranslation(language, "home.ctaRegister")}
                  </Link>
                </div>
              </div>

              {/* Hero Image */}
              <div className="relative h-96 md:h-full">
                <div className="absolute inset-0 bg-[url('/coffee-beans-with-finnish-flag.jpg')] bg-cover bg-center rounded-2xl shadow-2xl"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A4B2C]/20 to-transparent rounded-2xl"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#3E2723] text-center mb-12">
              {getTranslation(language, "home.benefits")}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Benefit 1 */}
              <div className="flex flex-col items-center text-center p-6 rounded-xl bg-[#F5F1E8]">
                <div className="w-12 h-12 bg-[#2A4B2C] rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold text-[#3E2723] mb-2">
                  {getTranslation(language, "home.benefit1Title")}
                </h3>
                <p className="text-[#3E2723]/70">{getTranslation(language, "home.benefit1Desc")}</p>
              </div>

              {/* Benefit 2 */}
              <div className="flex flex-col items-center text-center p-6 rounded-xl bg-[#F5F1E8]">
                <div className="w-12 h-12 bg-[#1E4C7A] rounded-full flex items-center justify-center mb-4">
                  <TrendingUp className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold text-[#3E2723] mb-2">
                  {getTranslation(language, "home.benefit2Title")}
                </h3>
                <p className="text-[#3E2723]/70">{getTranslation(language, "home.benefit2Desc")}</p>
              </div>

              {/* Benefit 3 */}
              <div className="flex flex-col items-center text-center p-6 rounded-xl bg-[#F5F1E8]">
                <div className="w-12 h-12 bg-[#2A4B2C] rounded-full flex items-center justify-center mb-4">
                  <Truck className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold text-[#3E2723] mb-2">
                  {getTranslation(language, "home.benefit3Title")}
                </h3>
                <p className="text-[#3E2723]/70">{getTranslation(language, "home.benefit3Desc")}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-16 md:py-24 bg-[#2A4B2C]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">7 kg</div>
                <p className="text-[#F5F1E8]">{getTranslation(language, "home.stat1")}</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">$1.4M</div>
                <p className="text-[#F5F1E8]">{getTranslation(language, "home.stat2")}</p>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">15-20%</div>
                <p className="text-[#F5F1E8]">{getTranslation(language, "home.stat3")}</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-[#1E4C7A]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{getTranslation(language, "home.cta")}</h2>
            <p className="text-lg text-blue-100 mb-8">{getTranslation(language, "home.ctaSubtitle")}</p>
            <Link
              href="/catalogo"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#1E4C7A] rounded-lg hover:bg-gray-100 transition font-bold text-lg gap-2"
            >
              {getTranslation(language, "home.ctaBrowseCatalog")}
              <ArrowRight size={20} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
