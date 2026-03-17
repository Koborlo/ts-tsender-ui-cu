"use client"

import React from "react"

interface InputProps {
  label: string
  placeholder?: string
  value: string | number
  type?: string
  large?: boolean
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
}

export default function Input({
  label,
  placeholder,
  value,
  type = "text",
  large = false,
  onChange,
}: InputProps) {
  
  // Base Tailwind classes for consistency
  const baseStyles = "w-full px-4 py-2 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-900"

  return (
    <div className="flex flex-col gap-2 w-full">
      {/* Label */}
      <label className="text-sm font-semibold text-gray-700 ml-1">
        {label}
      </label>

      {/* Logic to switch between Input and Textarea */}
      {large ? (
        <textarea
          rows={4}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`${baseStyles} resize-none`}
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={baseStyles}
        />
      )}
    </div>
  )
}