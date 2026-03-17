import React from 'react'

export default function AnimatedBackground(){
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden grid-overlay">
      <div className="absolute -top-24 -left-36 w-[620px] h-[620px] bg-gradient-to-tr from-redz/30 via-[#ff7a7a]/10 to-transparent rounded-full blur-3xl animate-blob"></div>
      <div className="absolute -bottom-44 -right-24 w-[540px] h-[540px] bg-gradient-to-br from-[#ff7a7a]/20 via-redz/10 to-transparent rounded-full blur-2xl animate-blob animation-delay-2000"></div>
      <div className="absolute top-1/3 left-1/4 w-[320px] h-[320px] border border-redz/10 rounded-full blur-sm pulse-border"></div>
    </div>
  )
}
