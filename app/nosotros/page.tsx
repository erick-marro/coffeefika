"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Users, Award, Globe, Heart } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"
import Link from "next/link"

export default function AboutPage() {
  const { language } = useLanguage()

  const team = [
    {
      roleKey: "about.ceoRole",
      nameKey: "about.ceoName",
      bioKey: "about.ceoBio",
      expertiseKey: "about.ceoExpertise",
    },
    {
      roleKey: "about.qualityRole",
      nameKey: "about.qualityName",
      bioKey: "about.qualityBio",
      expertiseKey: "about.qualityExpertise",
    },
    {
      roleKey: "about.logisticsRole",
      nameKey: "about.logisticsName",
      bioKey: "about.logisticsBio",
      expertiseKey: "about.logisticsExpertise",
    },
  ]

  const values = [
    {
      icon: Award,
      titleKey: "about.valueExcellence",
      descKey: "about.valueExcellenceDesc",
    },
    {
      icon: Globe,
      titleKey: "about.valueConnection",
      descKey: "about.valueConnectionDesc",
    },
    {
      icon: Heart,
      titleKey: "about.valueSustainability",
      descKey: "about.valueSustainabilityDesc",
    },
    {
      icon: Users,
      titleKey: "about.valueTransparency",
      descKey: "about.valueTransparencyDesc",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        <section className="bg-[#2A4B2C] text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-2">{getTranslation(language, "about.title")}</h1>
            <p className="text-lg text-[#F5F1E8]">{getTranslation(language, "about.subtitle")}</p>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="py-16 md:py-24 bg-[#F5F1E8]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white p-8 md:p-12 rounded-lg shadow-lg border-l-4 border-[#2A4B2C]">
              <h2 className="text-3xl font-bold text-[#3E2723] mb-6">{getTranslation(language, "about.storyTitle")}</h2>
              <p className="text-lg text-[#3E2723]/80 leading-relaxed mb-6">
                {getTranslation(language, "about.storyPart1")}
              </p>
              <p className="text-lg text-[#3E2723]/80 leading-relaxed mb-6">
                {getTranslation(language, "about.storyPart2")}
              </p>
              <p className="text-lg text-[#3E2723]/80 leading-relaxed">
                {getTranslation(language, "about.storyPart3")}
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#3E2723] text-center mb-12">
              {getTranslation(language, "about.values")}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <div key={index} className="flex gap-4 p-6 bg-[#F5F1E8] rounded-lg">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[#2A4B2C]">
                        <Icon className="text-white" size={24} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#3E2723] mb-2">
                        {getTranslation(language, value.titleKey)}
                      </h3>
                      <p className="text-[#3E2723]/70">{getTranslation(language, value.descKey)}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16 md:py-24 bg-[#F5F1E8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#3E2723] text-center mb-12">
              {getTranslation(language, "about.team")}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
                  <div className="h-48 bg-gradient-to-br from-[#2A4B2C] to-[#1E4C7A]"></div>

                  <div className="p-6">
                    <div className="text-sm font-semibold text-[#1E4C7A] mb-1">
                      {getTranslation(language, member.roleKey)}
                    </div>
                    <h3 className="text-xl font-bold text-[#3E2723] mb-3">
                      {getTranslation(language, member.nameKey)}
                    </h3>
                    <p className="text-[#3E2723]/70 text-sm leading-relaxed mb-4">
                      {getTranslation(language, member.bioKey)}
                    </p>
                    <div className="pt-4 border-t border-[#E8E6E1]">
                      <span className="inline-block px-3 py-1 bg-[#2A4B2C] text-white text-xs font-semibold rounded-full">
                        {getTranslation(language, member.expertiseKey)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Partner With Us */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#3E2723] text-center mb-12">
              {getTranslation(language, "about.whyPartner")}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold text-[#2A4B2C] mb-4">
                  {getTranslation(language, "about.expertise")}
                </h3>
                <p className="text-[#3E2723]/70 leading-relaxed mb-4">
                  {getTranslation(language, "about.expertiseDesc")}
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-[#1E4C7A] mb-4">
                  {getTranslation(language, "about.advantageTitle")}
                </h3>
                <p className="text-[#3E2723]/70 leading-relaxed mb-4">
                  {getTranslation(language, "about.advantageDesc")}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16 md:py-24 bg-[#2A4B2C]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              {getTranslation(language, "about.contactCTA")}
            </h2>
            <p className="text-lg text-[#F5F1E8] mb-8">{getTranslation(language, "about.contactCTASubtitle")}</p>
            <Link
              href="/contacto"
              className="inline-block px-8 py-4 bg-white text-[#2A4B2C] rounded-lg hover:bg-gray-100 transition font-bold text-lg"
            >
              {getTranslation(language, "about.getInTouch")}
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
