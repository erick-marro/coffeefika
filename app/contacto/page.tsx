"use client"

import type React from "react"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Mail, Phone, Clock, MapPin, Send } from "lucide-react"
import { useState } from "react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"

export default function ContactPage() {
  const { language } = useLanguage()
  const [formData, setFormData] = useState({
    empresa: "",
    pais: "Finlandia",
    contacto: "",
    email: "",
    telefono: "",
    volumen: "",
    tipoCafe: "",
    mensaje: "",
    aceptaTerminos: false,
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you would send this data to a backend
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        empresa: "",
        pais: "Finlandia",
        contacto: "",
        email: "",
        telefono: "",
        volumen: "",
        tipoCafe: "",
        mensaje: "",
        aceptaTerminos: false,
      })
    }, 3000)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1">
        <section className="bg-[#2A4B2C] text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-2">{getTranslation(language, "contact.title")}</h1>
            <p className="text-lg text-[#F5F1E8]">{getTranslation(language, "contact.description")}</p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <div className="space-y-8">
                {/* Email */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[#2A4B2C]">
                      <Mail className="text-white" size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#3E2723] mb-1">
                      {getTranslation(language, "contact.email")}
                    </h3>
                    <a href="mailto:partners@coffeefika.fi" className="text-[#1E4C7A] hover:underline">
                      partners@coffeefika.fi
                    </a>
                  </div>
                </div>

                {/* Phone Finlandia */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[#1E4C7A]">
                      <Phone className="text-white" size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#3E2723] mb-1">
                      {getTranslation(language, "contact.finland")}
                    </h3>
                    <p className="text-[#3E2723]/70">+358 (próximamente)</p>
                  </div>
                </div>

                {/* Phone El Salvador */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[#2A4B2C]">
                      <Phone className="text-white" size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#3E2723] mb-1">
                      {getTranslation(language, "contact.elSalvador")}
                    </h3>
                    <p className="text-[#3E2723]/70">+503 (próximamente)</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[#1E4C7A]">
                      <Clock className="text-white" size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#3E2723] mb-1">
                      {getTranslation(language, "contact.hours")}
                    </h3>
                    <p className="text-[#3E2723]/70">
                      Lunes - Viernes
                      <br />
                      8:00 - 16:00 EET
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="bg-[#F5F1E8] p-6 rounded-lg">
                  <div className="flex gap-3 mb-3">
                    <MapPin className="text-[#2A4B2C] flex-shrink-0" size={20} />
                    <h3 className="text-lg font-bold text-[#3E2723]">
                      {getTranslation(language, "contact.locations")}
                    </h3>
                  </div>
                  <p className="text-sm text-[#3E2723]/70">
                    <strong>{getTranslation(language, "contact.finland")}:</strong>
                    <br />
                    {getTranslation(language, "contact.finlandLocation")}
                  </p>
                  <p className="text-sm text-[#3E2723]/70 mt-3">
                    <strong>{getTranslation(language, "contact.elSalvador")}:</strong>
                    <br />
                    {getTranslation(language, "contact.salvadorLocation")}
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-[#F5F1E8] p-8 rounded-lg">
                <h2 className="text-2xl font-bold text-[#3E2723] mb-6">
                  {getTranslation(language, "contact.registerDistributor")}
                </h2>

                {submitted && (
                  <div className="mb-6 p-4 bg-green-100 border border-green-400 rounded-lg">
                    <p className="text-green-800 font-semibold">{getTranslation(language, "contact.formSuccess")}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Nombre Empresa */}
                  <div>
                    <label className="block text-sm font-semibold text-[#3E2723] mb-2">
                      {getTranslation(language, "contact.companyName")} *
                    </label>
                    <input
                      type="text"
                      name="empresa"
                      value={formData.empresa}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-[#E8E6E1] rounded-lg focus:outline-none focus:border-[#2A4B2C]"
                      placeholder="Tu distribuidora"
                    />
                  </div>

                  {/* País */}
                  <div>
                    <label className="block text-sm font-semibold text-[#3E2723] mb-2">
                      {getTranslation(language, "contact.country")} *
                    </label>
                    <select
                      name="pais"
                      value={formData.pais}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-[#E8E6E1] rounded-lg focus:outline-none focus:border-[#2A4B2C]"
                    >
                      <option value="Finlandia">Finlandia</option>
                      <option value="Suecia">Suecia</option>
                      <option value="Noruega">Noruega</option>
                      <option value="Dinamarca">Dinamarca</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Persona Contacto */}
                    <div>
                      <label className="block text-sm font-semibold text-[#3E2723] mb-2">
                        {getTranslation(language, "contact.contactPerson")} *
                      </label>
                      <input
                        type="text"
                        name="contacto"
                        value={formData.contacto}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-[#E8E6E1] rounded-lg focus:outline-none focus:border-[#2A4B2C]"
                        placeholder="Tu nombre"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-[#3E2723] mb-2">
                        {getTranslation(language, "contact.emailLabel")} *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-[#E8E6E1] rounded-lg focus:outline-none focus:border-[#2A4B2C]"
                        placeholder="email@empresa.com"
                      />
                    </div>
                  </div>

                  {/* Teléfono */}
                  <div>
                    <label className="block text-sm font-semibold text-[#3E2723] mb-2">
                      {getTranslation(language, "contact.phone2")} *
                    </label>
                    <input
                      type="tel"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-[#E8E6E1] rounded-lg focus:outline-none focus:border-[#2A4B2C]"
                      placeholder="+358 123 456 789"
                    />
                  </div>

                  {/* Volumen Anual */}
                  <div>
                    <label className="block text-sm font-semibold text-[#3E2723] mb-2">
                      {getTranslation(language, "contact.annualVolume")} *
                    </label>
                    <select
                      name="volumen"
                      value={formData.volumen}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-[#E8E6E1] rounded-lg focus:outline-none focus:border-[#2A4B2C]"
                    >
                      <option value="">Selecciona un rango</option>
                      <option value="100-500">100 - 500 sacos</option>
                      <option value="500-1000">500 - 1,000 sacos</option>
                      <option value="1000-5000">1,000 - 5,000 sacos</option>
                      <option value="5000+">5,000+ sacos</option>
                    </select>
                  </div>

                  {/* Tipo de Café Preferido */}
                  <div>
                    <label className="block text-sm font-semibold text-[#3E2723] mb-2">
                      {getTranslation(language, "contact.preferredCoffee")}
                    </label>
                    <select
                      name="tipoCafe"
                      value={formData.tipoCafe}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-[#E8E6E1] rounded-lg focus:outline-none focus:border-[#2A4B2C]"
                    >
                      <option value="">Sin preferencia específica</option>
                      <option value="bourbon">Bourbon</option>
                      <option value="pacas">Pacas</option>
                      <option value="pacamara">Pacamara</option>
                      <option value="tekisic">Tekisic</option>
                      <option value="mixto">Mixto</option>
                    </select>
                  </div>

                  {/* Mensaje */}
                  <div>
                    <label className="block text-sm font-semibold text-[#3E2723] mb-2">
                      {getTranslation(language, "contact.additionalMessage")}
                    </label>
                    <textarea
                      name="mensaje"
                      value={formData.mensaje}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-2 border border-[#E8E6E1] rounded-lg focus:outline-none focus:border-[#2A4B2C]"
                      placeholder="Cuéntanos más sobre tu distribuidora..."
                    />
                  </div>

                  {/* Aceptar Términos */}
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      name="aceptaTerminos"
                      checked={formData.aceptaTerminos}
                      onChange={handleChange}
                      required
                      className="mt-1 w-4 h-4"
                    />
                    <label className="text-sm text-[#3E2723]/70">
                      {getTranslation(language, "contact.acceptTerms")}
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={!formData.aceptaTerminos}
                    className="w-full px-6 py-3 bg-[#2A4B2C] text-white rounded-lg hover:bg-[#1E4C7A] transition font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send size={20} />
                    {getTranslation(language, "contact.submitButton")}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <section className="py-16 md:py-24 bg-[#F5F1E8]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-[#3E2723] text-center mb-12">
              {getTranslation(language, "contact.faq")}
            </h2>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-lg font-bold text-[#3E2723] mb-2">{getTranslation(language, "contact.faqQ1")}</h3>
                <p className="text-[#3E2723]/70">{getTranslation(language, "contact.faqA1")}</p>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-lg font-bold text-[#3E2723] mb-2">{getTranslation(language, "contact.faqQ2")}</h3>
                <p className="text-[#3E2723]/70">{getTranslation(language, "contact.faqA2")}</p>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-lg font-bold text-[#3E2723] mb-2">{getTranslation(language, "contact.faqQ3")}</h3>
                <p className="text-[#3E2723]/70">{getTranslation(language, "contact.faqA3")}</p>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <h3 className="text-lg font-bold text-[#3E2723] mb-2">{getTranslation(language, "contact.faqQ4")}</h3>
                <p className="text-[#3E2723]/70">{getTranslation(language, "contact.faqA4")}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
