'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { FaBars, FaTimes } from 'react-icons/fa'

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavigation = (sectionId: string) => {
    setIsOpen(false)
    if (pathname !== '/') {
      router.push(`/#${sectionId}`)
    } else {
      const element = document.getElementById(sectionId)
      element?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white shadow-md py-2' 
        : 'bg-transparent py-4'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <button 
              onClick={() => handleNavigation('inicio')} 
              className="flex items-center"
            >
              <Image
                src="/images/detox.png"
                alt="Logo"
                width={150}
                height={40}
                className={`h-10 w-auto ${isScrolled ? 'filter-none' : 'brightness-0 invert'}`}
              />
            </button>
          </div>

          {/* Menú de escritorio */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => handleNavigation('inicio')}
              className={`font-medium transition-colors ${
                isScrolled ? 'text-gray-800 hover:text-purple-600' : 'text-white hover:text-purple-300'
              }`}
            >
              Inicio
            </button>
            <button
              onClick={() => handleNavigation('planes')}
              className={`font-medium transition-colors ${
                isScrolled ? 'text-gray-800 hover:text-purple-600' : 'text-white hover:text-purple-300'
              }`}
            >
              Proceso D3tox
            </button>
            <button
              onClick={() => handleNavigation('discord')}
              className={`font-medium transition-colors ${
                isScrolled ? 'text-gray-800 hover:text-purple-600' : 'text-white hover:text-purple-300'
              }`}
            >
              Comunidad
            </button>
            <button
              onClick={() => router.push('/recursos')}
              className={`font-medium transition-colors ${
                isScrolled ? 'text-gray-800 hover:text-purple-600' : 'text-white hover:text-purple-300'
              }`}
            >
              Recursos
            </button>
            <button
              onClick={() => handleNavigation('contacto')}
              className={`font-medium transition-colors ${
                isScrolled ? 'text-gray-800 hover:text-purple-600' : 'text-white hover:text-purple-300'
              }`}
            >
              Contacto
            </button>
          </nav>

          {/* Botón del menú móvil */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <FaTimes className={isScrolled ? 'text-gray-800' : 'text-white'} />
            ) : (
              <FaBars className={isScrolled ? 'text-gray-800' : 'text-white'} />
            )}
          </button>
        </div>

        {/* Menú móvil */}
        {isOpen && (
          <div className="md:hidden">
            <nav className="flex flex-col space-y-4 pt-4 pb-4">
              <button
                onClick={() => handleNavigation('inicio')}
                className={`font-medium transition-colors ${
                  isScrolled ? 'text-gray-800 hover:text-purple-600' : 'text-white hover:text-purple-300'
                }`}
              >
                Inicio
              </button>
              <button
                onClick={() => handleNavigation('planes')}
                className={`font-medium transition-colors ${
                  isScrolled ? 'text-gray-800 hover:text-purple-600' : 'text-white hover:text-purple-300'
                }`}
              >
                Proceso D3tox
              </button>
              <button
                onClick={() => handleNavigation('discord')}
                className={`font-medium transition-colors ${
                  isScrolled ? 'text-gray-800 hover:text-purple-600' : 'text-white hover:text-purple-300'
                }`}
              >
                Comunidad
              </button>
              <button
                onClick={() => {
                  setIsOpen(false)
                  router.push('/recursos')
                }}
                className={`font-medium transition-colors ${
                  isScrolled ? 'text-gray-800 hover:text-purple-600' : 'text-white hover:text-purple-300'
                }`}
              >
                Recursos
              </button>
              <button
                onClick={() => handleNavigation('contacto')}
                className={`font-medium transition-colors ${
                  isScrolled ? 'text-gray-800 hover:text-purple-600' : 'text-white hover:text-purple-300'
                }`}
              >
                Contacto
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}