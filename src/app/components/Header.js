"use client"
import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import Link from "next/link"

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4 transition-all duration-300 ${
          isScrolled ? "bg-black/80 backdrop-blur-md rounded-b-[8px]" : "bg-transparent"
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img src="/Logo/Logo.png" alt="Slice N Share" className="h-8 md:h-10" />
            {/* <span className="hidden md:inline text-white font-bold">SLICE N SHARE</span> */}
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="#home" className="text-white text-sm font-medium hover:text-purple-400 transition">
              Home
            </Link>
            <Link href="#tournament" className="text-white text-sm font-medium hover:text-purple-400 transition">
              Tournament
            </Link>
            <Link href="#events" className="text-white text-sm font-medium hover:text-purple-400 transition">
              Events
            </Link>
            <Link href="#news" className="text-white text-sm font-medium hover:text-purple-400 transition">
              News
            </Link>
            <Link href="#contact" className="text-white text-sm font-medium hover:text-purple-400 transition">
              Contact Us
            </Link>
          </nav>

          {/* Sign Up Button */}
          <button
            className="px-6 py-2 rounded-full font-bold text-white transition"
            style={{
              backgroundColor: "#8117EE",
              fontSize: "13px",
            }}
          >
            Sign Up
          </button>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-black/95 border-b border-purple-500/20">
          <nav className="flex flex-col space-y-4 p-4">
            <Link href="#home" className="text-white text-sm font-medium">
              Home
            </Link>
            <Link href="#tournament" className="text-white text-sm font-medium">
              Tournament
            </Link>
            <Link href="#events" className="text-white text-sm font-medium">
              Events
            </Link>
            <Link href="#news" className="text-white text-sm font-medium">
              News
            </Link>
            <Link href="#contact" className="text-white text-sm font-medium">
              Contact Us
            </Link>
          </nav>
        </div>
      )}
    </>
  )
}
