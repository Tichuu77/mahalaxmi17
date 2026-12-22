"use client"

import { useEffect, useState, useCallback } from "react"
import { X, ChevronLeft, ChevronRight, Sparkles, Maximize2 } from "lucide-react"

const galleryItems = [
  {
    id: 1,
    src: "/m51-entrance-gate.jpeg",
    title: "Grand Entrance Arch & Tree-Lined Boulevard",
    category: "Entrance",
  },
  {
    id: 2,
    src: "/m51-club-aerial.jpeg",
    title: "Signature Clubhouse & Olympic Swimming Pool",
    category: "Club & Pool",
  },
  {
    id: 3,
    src: "/m51-clock-tower.jpeg",
    title: "Iconic Clock Tower Circle & Main Avenue",
    category: "Landmark",
  },
  {
    id: 4,
    src: "/m51-football-ground.jpeg",
    title: "Football Ground & Box Cricket Sports Turfs",
    category: "Sports Enclave",
  },
  {
    id: 5,
    src: "/m51-kids-play.jpeg",
    title: "Children’s Adventure Play Wonderland",
    category: "Kids Play",
  },
  {
    id: 6,
    src: "/m51-reception.jpeg",
    title: "Township Reception & Welcome Lounge",
    category: "Reception",
  },
]

const TOTAL = galleryItems.length
const nextId = (id: number) => galleryItems[(galleryItems.findIndex(i => i.id === id) + 1) % TOTAL].id
const prevId = (id: number) => galleryItems[(galleryItems.findIndex(i => i.id === id) - 1 + TOTAL) % TOTAL].id

export function GallerySection() {
  const [selectedId, setSelectedId] = useState<number | null>(null)

  const handleOpen = useCallback((id: number) => setSelectedId(id), [])
  const handleClose = useCallback(() => setSelectedId(null), [])
  const handlePrev = useCallback(() => setSelectedId(prev => prev !== null ? prevId(prev) : null), [])
  const handleNext = useCallback(() => setSelectedId(prev => prev !== null ? nextId(prev) : null), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose()
      if (e.key === "ArrowLeft") handlePrev()
      if (e.key === "ArrowRight") handleNext()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [handleClose, handlePrev, handleNext])

  const activeItem = selectedId !== null ? galleryItems.find(i => i.id === selectedId) : null

  return (
    <section id="gallery" className="py-14 sm:py-20 bg-white border-b border-stone-100">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C9862b]/15 text-[#a86a1a] text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles size={12} className="text-[#C9862b]" />
            VISUAL TOUR
          </div>
          <h2
            className="text-2xl sm:text-4xl font-extrabold text-[#1e3831] leading-tight mb-2"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Township <span style={{ color: "#C9862b" }}>Gallery</span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-600">
            Take a visual walk through Mahalaxmi Nagar 51 Anaya infrastructure and actual on-ground amenities.
          </p>
        </div>

        {/* 6 Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              onClick={() => handleOpen(item.id)}
              className="group relative rounded-2xl overflow-hidden bg-stone-900 border border-stone-200 cursor-pointer shadow-xs hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-60 sm:h-64 overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Tag */}
                <div className="absolute top-3 left-3 bg-[#1e3831]/90 backdrop-blur-xs text-[#C9862b] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  {item.category}
                </div>

                {/* Enlarge Icon */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 size={14} />
                </div>

                {/* Bottom title */}
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h3 className="text-sm font-bold leading-snug drop-shadow-xs">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 select-none"
          onClick={handleClose}
        >
          {/* Close */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10 cursor-pointer"
            aria-label="Close Gallery"
          >
            <X size={22} />
          </button>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); handlePrev() }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10 cursor-pointer"
            aria-label="Previous Image"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); handleNext() }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10 cursor-pointer"
            aria-label="Next Image"
          >
            <ChevronRight size={24} />
          </button>

          {/* Image & Caption */}
          <div
            className="relative max-w-4xl max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeItem.src}
              alt={activeItem.title}
              className="max-h-[75vh] w-auto object-contain rounded-xl shadow-2xl"
            />
            <div className="mt-3 text-center text-white">
              <span className="text-[10px] font-bold text-[#C9862b] uppercase tracking-wider">
                {activeItem.category} · {galleryItems.findIndex(i => i.id === activeItem.id) + 1} of {TOTAL}
              </span>
              <p className="text-sm font-semibold mt-0.5">{activeItem.title}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
