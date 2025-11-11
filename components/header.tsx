"use client"
import { Menu } from "lucide-react"
import { useState } from "react"
import Link from "next/link"
import { auth } from "@/lib/firebase"
import { signOut } from "firebase/auth"
import { useProgress } from "@/hooks/use-progress"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user, progress } = useProgress()

  const handleSignOut = async () => {
    try {
      await signOut(auth)
    } catch (error) {
      console.error("Error signing out", error)
    }
  }

  const UserDisplay = () => {
    if (!user || !progress) {
      return <div className="text-white">Welcome!</div>;
    }
    return (
      <div className="flex items-center gap-4">
        <span className="text-white font-bold">Welcome, {progress.name}!</span>
        <button onClick={handleSignOut} className="hover:text-blue-400 transition text-sm text-gray-300">
          (Sign Out)
        </button>
      </div>
    );
  };

  return (
    <header className="bg-black border-b border-gray-800 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">←</span>
          </div>
          <span className="text-2xl font-bold text-blue-400">Starfall</span>
          <span className="text-yellow-400 text-xl">★</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-white">
          <Link href="/progress" className="hover:text-purple-400 transition">
            My Progress
          </Link>
          <Link href="/teacher" className="hover:text-blue-400 transition">
            Parents & Teachers
          </Link>
          <UserDisplay />
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav className="md:hidden mt-4 flex flex-col gap-4 text-white pb-4">
          <Link href="/progress" className="hover:text-purple-400 transition">
            My Progress
          </Link>
          <Link href="/teacher" className="hover:text-blue-400 transition">
            Parents & Teachers
          </Link>
          <div className="border-t border-gray-700 pt-4">
            <UserDisplay />
          </div>
        </nav>
      )}
    </header>
  )
}