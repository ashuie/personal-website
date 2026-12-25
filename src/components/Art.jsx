import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

// Each image lives in public/art/. Width/height are the file's pixel size,
// used only to reserve space so the layout doesn't jump while images load.
const SECTIONS = [
  {
    id: 'major-prints',
    title: 'major prints',
    // Masonry columns: the WIP piece tucks under the shorter blue-top print.
    layout: 'columns-1 sm:columns-2 gap-5 [&>*]:mb-5 [&>*]:break-inside-avoid',
    items: [
      { src: 'major-blue-top.webp', w: 1754, h: 2000 },
      { src: 'major-elf-wip.webp', w: 2000, h: 1841, wip: true },
      { src: 'major-fox-mask.webp', w: 1304, h: 2000 },
    ],
  },
  {
    id: 'stickers',
    title: 'stickers & keychains',
    layout: 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4',
    items: [
      { src: 'sticker-pink-coral.webp', w: 1000, h: 1000 },
      { src: 'sticker-poro.webp', w: 1000, h: 1000 },
      { src: 'sticker-glasses-cat.webp', w: 1000, h: 1000 },
      { src: 'sticker-glasses-bunny.webp', w: 1000, h: 1000 },
      { src: 'sticker-glasses-bear.webp', w: 1000, h: 1000 },
      { src: 'sticker-fire-cat.webp', w: 1000, h: 1000 },
      { src: 'sticker-spheal-approval.webp', w: 1000, h: 1000 },
      { src: 'sticker-balloon-blob.webp', w: 1000, h: 1000 },
      { src: 'sticker-brown-squirrel.webp', w: 1000, h: 1000 },
    ],
  },
  {
    id: 'character-keychains',
    title: 'character keychains',
    layout: 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4',
    items: [
      { src: 'keychain-base-lineart.webp', w: 1000, h: 1000 },
      { src: 'keychain-pink-fox.webp', w: 1000, h: 1000 },
      { src: 'keychain-star-girl.webp', w: 1000, h: 1000 },
      { src: 'keychain-blue-girl.webp', w: 1000, h: 1000 },
      { src: 'keychain-dark-hair-boy.webp', w: 1000, h: 1000 },
    ],
    note: 'more coming soon!',
  },
  {
    id: 'greeting-cards',
    title: 'greeting cards',
    layout: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-start',
    items: [
      { src: 'card-poro-birthday.webp', w: 1143, h: 1600 },
    ],
  },
  {
    id: 'minor-prints',
    title: 'minor prints',
    layout: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-start',
    items: [
      { src: 'minor-pink-hair.webp', w: 1800, h: 1752 },
    ],
  },
  {
    id: 'older-work',
    title: 'older work',
    layout: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-start',
    items: [
      { src: 'older-pink-braids.webp', w: 1484, h: 1800 },
      { src: 'older-lanterns.webp', w: 1125, h: 1800 },
      { src: 'older-cat-ears.webp', w: 1200, h: 1200 },
    ],
  },
  {
    id: 'sketches',
    title: 'sketches & wips',
    layout: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-start',
    items: [
      { src: 'sketch-dress.webp', w: 1383, h: 1800 },
      { src: 'wip-brown-streak.webp', w: 1600, h: 1600 },
    ],
  },
]

export default function Art() {
  const [open, setOpen] = useState(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <div className="bg-[#0a0b0f] text-gray-200 font-sans min-h-screen relative overflow-x-hidden">
      <div
        className="absolute inset-0 pointer-events-none select-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(249,168,212,0.08) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 py-8 sm:py-12 animate-fade-up">
        <nav className="mb-14">
          <Link
            to="/"
            className="text-sm text-gray-500 hover:text-pink-300 transition-colors duration-300"
          >
            ← home
          </Link>
        </nav>

        <header className="mb-16 max-w-2xl">
          <div className="inline-block mb-5">
            <h1 className="font-serif italic text-pink-300 text-5xl leading-none">about</h1>
            <div className="mt-2 h-px bg-pink-300/50 animate-draw-line" />
          </div>
          <p className="text-gray-400 leading-relaxed">
            Hi, I'm Ashley! I'm a current student at UT Austin studying computer science and I love
            to draw fanart for media I like and games I play :D
          </p>
        </header>

        {SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="mb-16 scroll-mt-8">
            <div className="flex items-baseline gap-3 mb-5">
              <h2 className="font-serif italic text-pink-300 text-3xl">{section.title}</h2>
              <div className="flex-1 h-px bg-gray-800" />
            </div>

            <div className={section.layout}>
              {section.items.map((item) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setOpen(item)}
                  className="group relative block w-full overflow-hidden rounded-lg border border-gray-800 hover:border-pink-300/50 transition-colors duration-300 cursor-zoom-in"
                >
                  <img
                    src={`/art/${item.src}`}
                    alt=""
                    width={item.w}
                    height={item.h}
                    loading="lazy"
                    className="block w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  {item.wip && (
                    <span className="absolute top-3 left-3 rounded-full border border-pink-300/40 bg-[#0a0b0f]/80 backdrop-blur-sm px-3 py-1 font-serif italic text-pink-300 text-base">
                      work in progress
                    </span>
                  )}
                </button>
              ))}
            </div>

            {section.note && (
              <p className="mt-4 font-serif italic text-lg text-pink-300/80">{section.note}</p>
            )}
          </section>
        ))}

        <footer className="pt-6 border-t border-gray-800 text-sm">
          <Link to="/" className="text-gray-500 hover:text-pink-300 transition-colors duration-300">
            ← home
          </Link>
        </footer>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-50 bg-[#0a0b0f]/95 flex items-center justify-center p-4 sm:p-10 cursor-zoom-out"
          >
            <img
              src={`/art/${open.src}`}
              alt=""
              className="max-w-full max-h-full object-contain rounded-md"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
