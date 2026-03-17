import React from 'react'

export default function Footer(){
  return (
    <footer className="mt-12 border-t border-[rgba(255,255,255,0.02)] bg-[rgba(0,0,0,0.4)]">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-lg font-semibold">Code Redz</div>
          <div className="text-xs text-gray-400">© {new Date().getFullYear()} Code Redz. All rights reserved.</div>
        </div>
        <div className="flex items-center gap-4">
          <a className="text-gray-300 hover:text-redz" href="#">GitHub</a>
          <a className="text-gray-300 hover:text-redz" href="#">LinkedIn</a>
          <a className="text-gray-300 hover:text-redz" href="#">Instagram</a>
        </div>
      </div>
    </footer>
  )
}
