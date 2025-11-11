"use client"

export default function Footer() {
  return (
    <footer className="bg-black border-t border-purple-800 py-8 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Settings Notice */}
        <div className="text-center mb-6 py-4 bg-purple-900 bg-opacity-30 rounded-lg">
          <p className="text-white text-lg font-semibold">Use Settings to Hide Grades 4&5</p>
        </div>

        {/* Copyright */}
        <div className="text-center text-gray-400 text-sm">
          <p>
            Starfall® and Starfall.com® are registered trademarks in the U.S., the European Union, and various other
            countries. Copyright © 2002–2025 by Starfall Education. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
