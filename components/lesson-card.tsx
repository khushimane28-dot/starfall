"use client"

import Link from "next/link"
import { useState } from "react"

interface Lesson {
  id: number
  title: string
  icon: string
}

interface LessonCardProps {
  lesson: Lesson
  subject: string
}

export default function LessonCard({ lesson, subject }: LessonCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link
      href={`/${subject}/${lesson.id}`}
      className="group relative overflow-hidden rounded-2xl border-2 border-white bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-700 hover:to-gray-800 transition-all duration-300 transform hover:scale-105"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Card content */}
      <div className="aspect-square flex flex-col items-center justify-center p-4 relative">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-blue-500/0 group-hover:from-purple-500/20 group-hover:to-blue-500/20 transition-all duration-300" />

        {/* Icon */}
        <div className={`text-5xl mb-3 transition-transform duration-300 ${isHovered ? "scale-110" : "scale-100"}`}>
          {lesson.icon}
        </div>

        {/* Title */}
        <h3 className="text-center font-bold text-white text-sm md:text-base leading-tight relative z-10">
          {lesson.title}
        </h3>
      </div>
    </Link>
  )
}
