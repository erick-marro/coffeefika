"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CheckCircle, Building2, Beaker, ShoppingCart, Truck, MapPin } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"

export default function ProcessPage() {
  const { language } = useLanguage()

  const steps = [
    {
      number: 1,
      titleKey: "process.step1",
      descKey: "process.step1Desc",
      icon: Building2,
      color: "#2A4B2C",
    },
    {
      number: 2,
      titleKey: "process.step2",
      descKey: "process.step2Desc",
      icon: Beaker,
      color: "#1E4C7A",
    },
    {
      number: 3,
      titleKey: "process.step3",
      descKey: "process.step3Desc",
      icon: ShoppingCart,
      color: "#2A4B2C",
    },
    {
      number: 4,
      titleKey: "process.step4",
      descKey: "process.step4Desc",
      icon: Truck,
      color: "#1E4C7A",
    },
    {
      number: 5,
      titleKey: "process.step5",
      descKey: "process.step5Desc",
      icon: MapPin,
      color: "#2A4B2C",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        <section className="bg-[#2A4B2C] text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-2">{getTranslation(language, "process.title")}</h1>
            <p className="text-lg text-[#F5F1E8]">{getTranslation(language, "process.description")}</p>
          </div>
        </section>

        {/* Process Steps */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-12">
              {steps.map((step, index) => {
                const Icon = step.icon
                return (
                  <div key={step.number} className="flex flex-col md:flex-row gap-8 items-start">
                    {/* Timeline visual */}
                    <div className="flex flex-col items-center md:w-32 flex-shrink-0">
                      <div
                        className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-2xl mb-4"
                        style={{ backgroundColor: step.color }}
                      >
                        <Icon size={32} />
                      </div>
                      {index < steps.length - 1 && (
                        <div className="w-1 h-24 md:h-32" style={{ backgroundColor: step.color, opacity: 0.3 }} />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-2">
                      <div className="bg-[#F5F1E8] p-8 rounded-lg">
                        <h3 className="text-2xl font-bold text-[#3E2723] mb-3">
                          Paso {step.number}: {getTranslation(language, step.titleKey)}
                        </h3>
                        <p className="text-[#3E2723]/70 text-lg leading-relaxed">
                          {getTranslation(language, step.descKey)}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Key Metrics */}
        <section className="py-16 md:py-24 bg-[#F5F1E8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#3E2723] text-center mb-12">
              {getTranslation(language, "process.commitments")}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-lg border-2 border-[#2A4B2C]">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="text-[#2A4B2C]" size={28} />
                  <h3 className="text-xl font-bold text-[#3E2723]">
                    {getTranslation(language, "process.commitment1")}
                  </h3>
                </div>
                <p className="text-[#3E2723]/70">{getTranslation(language, "process.commitment1Desc")}</p>
              </div>

              <div className="bg-white p-8 rounded-lg border-2 border-[#1E4C7A]">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="text-[#1E4C7A]" size={28} />
                  <h3 className="text-xl font-bold text-[#3E2723]">
                    {getTranslation(language, "process.commitment2")}
                  </h3>
                </div>
                <p className="text-[#3E2723]/70">{getTranslation(language, "process.commitment2Desc")}</p>
              </div>

              <div className="bg-white p-8 rounded-lg border-2 border-[#2A4B2C]">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="text-[#2A4B2C]" size={28} />
                  <h3 className="text-xl font-bold text-[#3E2723]">
                    {getTranslation(language, "process.commitment3")}
                  </h3>
                </div>
                <p className="text-[#3E2723]/70">{getTranslation(language, "process.commitment3Desc")}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Our Process */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#3E2723] mb-12">
              {getTranslation(language, "process.whyDifferent")}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#2A4B2C]">{getTranslation(language, "process.efficiency")}</h3>
                <p className="text-[#3E2723]/70 leading-relaxed">
                  {getTranslation(language, "process.efficiencyDesc")}
                </p>

                <h3 className="text-xl font-bold text-[#2A4B2C] pt-4">
                  {getTranslation(language, "process.transparency")}
                </h3>
                <p className="text-[#3E2723]/70 leading-relaxed">
                  {getTranslation(language, "process.transparencyDesc")}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#1E4C7A]">{getTranslation(language, "process.consistency")}</h3>
                <p className="text-[#3E2723]/70 leading-relaxed">
                  {getTranslation(language, "process.consistencyDesc")}
                </p>

                <h3 className="text-xl font-bold text-[#1E4C7A] pt-4">{getTranslation(language, "process.support")}</h3>
                <p className="text-[#3E2723]/70 leading-relaxed">{getTranslation(language, "process.supportDesc")}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
