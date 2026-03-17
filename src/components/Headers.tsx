 "use client"

import { ConnectButton } from "@rainbow-me/rainbowkit"
import { FaGithub } from "react-icons/fa"
import Image from "next/image" // Fixed the lowercase 'i' from your prompt

export default function Header() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 border-b border-gray-200 bg-white">
      {/* Left Side: Title & Logo */}
      <div className="flex items-center gap-2">
        {/* If you have a logo image, you'd use the Image component here */}
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          tsender
        </h1>
      </div>

      {/* Right Side: Actions */}
      <div className="flex items-center gap-4">
        {/* GitHub Link */}
        <a 
          href="https://github.com/cyfrin/Tsender" // Replace with your repo link
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-700"
        >
          <FaGithub size={20} />
          <span className="font-medium">GitHub</span>
        </a>

        {/* RainbowKit Connect Button */}
        <ConnectButton 
          accountStatus="address" 
          showBalance={false} 
        />
      </div>
    </nav>
  )
}