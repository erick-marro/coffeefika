"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { useState, useMemo } from "react"
import { MapPin, Droplet } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { getTranslation } from "@/lib/i18n"

// Sample coffee data
const coffeeProducts = [
  {
    id: 1,
    name: "Bourbon Apaneca Premium",
    region: "Apaneca",
    altitude: "1600-1800 msnm",
    varietal: "Bourbon",
    processing: "Lavado",
    score: 87.5,
    notes: ["Chocolate", "Caramelo", "Naranja"],
    price: "$2,400",
    image: "/coffee-apaneca.jpg",
  },
  {
    id: 2,
    name: "Pacamara Santa Ana",
    region: "Santa Ana",
    altitude: "1800+",
    varietal: "Pacamara",
    processing: "Honey",
    score: 88.0,
    notes: ["Frutos rojos", "Miel", "Vainilla"],
    price: "$2,600",
    image: "/coffee-santa-ana.jpg",
  },
  {
    id: 3,
    name: "Pacas Chalatenango",
    region: "Chalatenango",
    altitude: "1200-1600 msnm",
    varietal: "Pacas",
    processing: "Natural",
    score: 86.5,
    notes: ["Frutas tropicales", "Chocolate", "Nuez"],
    price: "$2,200",
    image: "/coffee-chalatenango.jpg",
  },
  {
    id: 4,
    name: "Tekisic Premium Especial",
    region: "Apaneca",
    altitude: "1800+",
    varietal: "Tekisic",
    processing: "Lavado",
    score: 89.0,
    notes: ["Cacao", "Cereza", "Especias"],
    price: "$2,800",
    image: "/coffee-tekisic.jpg",
  },
  {
    id: 5,
    name: "Bourbon Santa Ana Honey",
    region: "Santa Ana",
    altitude: "1600-1800 msnm",
    varietal: "Bourbon",
    processing: "Honey",
    score: 87.0,
    notes: ["Caramelo", "Manzana", "Miel"],
    price: "$2,500",
    image: "/coffee-bourbon-honey.jpg",
  },
  {
    id: 6,
    name: "Pacamara Natural Especial",
    region: "Chalatenango",
    altitude: "1800+",
    varietal: "Pacamara",
    processing: "Natural",
    score: 90.0,
    notes: ["Frambuesa", "Miel silvestre", "Tabaco"],
    price: "$3,000",
    image: "/coffee-pacamara-special.jpg",
  },
]

const regions = ["Apaneca", "Santa Ana", "Chalatenango"]
const altitudes = ["1200-1600 msnm", "1600-1800 msnm", "1800+"]
const varietals = ["Bourbon", "Pacas", "Pacamara", "Tekisic"]
const processings = ["Honey", "Lavado", "Natural"]
const scores = ["84-86", "87-89", "90+"]

export default function CatalogPage() {
  const { language } = useLanguage()
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [selectedAltitude, setSelectedAltitude] = useState<string | null>(null)
  const [selectedVarietal, setSelectedVarietal] = useState<string | null>(null)
  const [selectedProcessing, setSelectedProcessing] = useState<string | null>(null)
  const [selectedScore, setSelectedScore] = useState<string | null>(null)

  // Filter products based on selections
  const filteredProducts = useMemo(() => {
    return coffeeProducts.filter((product) => {
      if (selectedRegion && product.region !== selectedRegion) return false
      if (selectedAltitude && product.altitude !== selectedAltitude) return false
      if (selectedVarietal && product.varietal !== selectedVarietal) return false
      if (selectedProcessing && product.processing !== selectedProcessing) return false
      if (selectedScore) {
        const [min, max] = selectedScore === "90+" ? [90, 100] : selectedScore === "87-89" ? [87, 89] : [84, 86]
        if (product.score < min || product.score > max) return false
      }
      return true
    })
  }, [selectedRegion, selectedAltitude, selectedVarietal, selectedProcessing, selectedScore])

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />

      <main className="flex-1">
        {/* Header */}
        <section className="bg-[#2A4B2C] text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-2">{getTranslation(language, "catalog.title")}</h1>
            <p className="text-lg text-[#F5F1E8]">{getTranslation(language, "catalog.description")}</p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters */}
            <div className="lg:col-span-1">
              <div className="sticky top-20 space-y-6">
                <div className="bg-[#F5F1E8] p-6 rounded-lg">
                  <h3 className="font-bold text-[#3E2723] mb-4">{getTranslation(language, "catalog.filterRegion")}</h3>
                  <div className="space-y-2">
                    {regions.map((region) => (
                      <label key={region} className="flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedRegion === region}
                          onChange={(e) => setSelectedRegion(e.target.checked ? region : null)}
                          className="mr-3 w-4 h-4"
                        />
                        <span className="text-[#3E2723]">{region}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="bg-[#F5F1E8] p-6 rounded-lg">
                  <h3 className="font-bold text-[#3E2723] mb-4">
                    {getTranslation(language, "catalog.filterAltitude")}
                  </h3>
                  <div className="space-y-2">
                    {altitudes.map((altitude) => (
                      <label key={altitude} className="flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedAltitude === altitude}
                          onChange={(e) => setSelectedAltitude(e.target.checked ? altitude : null)}
                          className="mr-3 w-4 h-4"
                        />
                        <span className="text-[#3E2723]">{altitude}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="bg-[#F5F1E8] p-6 rounded-lg">
                  <h3 className="font-bold text-[#3E2723] mb-4">
                    {getTranslation(language, "catalog.filterVarietal")}
                  </h3>
                  <div className="space-y-2">
                    {varietals.map((varietal) => (
                      <label key={varietal} className="flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedVarietal === varietal}
                          onChange={(e) => setSelectedVarietal(e.target.checked ? varietal : null)}
                          className="mr-3 w-4 h-4"
                        />
                        <span className="text-[#3E2723]">{varietal}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="bg-[#F5F1E8] p-6 rounded-lg">
                  <h3 className="font-bold text-[#3E2723] mb-4">
                    {getTranslation(language, "catalog.filterProcessing")}
                  </h3>
                  <div className="space-y-2">
                    {processings.map((processing) => (
                      <label key={processing} className="flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedProcessing === processing}
                          onChange={(e) => setSelectedProcessing(e.target.checked ? processing : null)}
                          className="mr-3 w-4 h-4"
                        />
                        <span className="text-[#3E2723]">{processing}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="bg-[#F5F1E8] p-6 rounded-lg">
                  <h3 className="font-bold text-[#3E2723] mb-4">{getTranslation(language, "catalog.filterScore")}</h3>
                  <div className="space-y-2">
                    {scores.map((score) => (
                      <label key={score} className="flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedScore === score}
                          onChange={(e) => setSelectedScore(e.target.checked ? score : null)}
                          className="mr-3 w-4 h-4"
                        />
                        <span className="text-[#3E2723]">{score}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedRegion(null)
                    setSelectedAltitude(null)
                    setSelectedVarietal(null)
                    setSelectedProcessing(null)
                    setSelectedScore(null)
                  }}
                  className="w-full px-4 py-2 bg-[#1E4C7A] text-white rounded-lg hover:bg-[#0E2F4A] transition"
                >
                  {getTranslation(language, "catalog.clearFilters")}
                </button>
              </div>
            </div>

            {/* Products */}
            <div className="lg:col-span-3">
              <div className="mb-6">
                <p className="text-[#3E2723]/70">
                  {getTranslation(language, "catalog.showing")} <strong>{filteredProducts.length}</strong>{" "}
                  {getTranslation(language, "catalog.products")}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white border border-[#E8E6E1] rounded-lg overflow-hidden hover:shadow-lg transition"
                  >
                    <div className="relative h-48 bg-gray-100">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-[#2A4B2C] text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {product.score}
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="text-lg font-bold text-[#3E2723] mb-2">{product.name}</h3>

                      <div className="space-y-2 mb-4 text-sm text-[#3E2723]/70">
                        <div className="flex items-center gap-2">
                          <MapPin size={16} />
                          <span>
                            {product.region} • {product.altitude}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Droplet size={16} />
                          <span>
                            {product.varietal} • {product.processing}
                          </span>
                        </div>
                      </div>

                      <div className="mb-4">
                        <p className="text-sm font-semibold text-[#3E2723] mb-2">
                          {getTranslation(language, "catalog.tastingNotes")}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {product.notes.map((note) => (
                            <span key={note} className="px-3 py-1 bg-[#F5F1E8] text-[#3E2723] text-xs rounded-full">
                              {note}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-[#E8E6E1]">
                        <div className="text-2xl font-bold text-[#2A4B2C]">{product.price}</div>
                        <button className="px-4 py-2 bg-[#2A4B2C] text-white rounded-lg hover:bg-[#1E4C7A] transition text-sm font-semibold">
                          {getTranslation(language, "catalog.requestSample")}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-[#3E2723]/70 text-lg">{getTranslation(language, "catalog.noResults")}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
