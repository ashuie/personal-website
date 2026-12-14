import { Link } from 'react-router-dom'

export default function Art() {
  return (
    <div className="bg-[#0a0b0f] text-gray-200 font-sans min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none select-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(249,168,212,0.08) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center gap-4">
        <p className="font-serif italic text-pink-300 text-3xl">
          WIP, portfolio to be posted
        </p>
        <Link
          to="/"
          className="text-sm text-gray-500 hover:text-pink-300 transition-colors duration-300"
        >
          home
        </Link>
      </div>
    </div>
  )
}
