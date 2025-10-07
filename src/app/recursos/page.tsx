'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { DonationModal } from '@/components/DonationModal'

interface Resource {
  id: number
  title: string
  description: string
  type: 'free' | 'premium'
  imageUrl: string
  link: string
}

export default function RecursosPage() {
  const [filter, setFilter] = useState<'all' | 'free' | 'premium'>('all')
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false)

  const resources: Resource[] = [
    {
      id: 1,
      title: 'Guía de Inicio D3tox',
      description: 'Material introductorio para comenzar tu proceso de desintoxicación digital.',
      type: 'free',
      imageUrl: '/images/recursos/guia-inicio.png',
      link: '#'
    },
    {
      id: 2,
      title: 'Plan de 21 Días - Material Complementario',
      description: 'Recursos adicionales para fortalecer tu experiencia en el plan de 21 días.',
      type: 'premium',
      imageUrl: '/images/recursos/plan-21.png',
      link: '#'
    },
    {
      id: 3,
      title: 'Devocional Digital',
      description: 'Reflexiones diarias para mantener un equilibrio entre la fe y la tecnología.',
      type: 'free',
      imageUrl: '/images/recursos/devocional.png',
      link: '#'
    },
    {
      id: 4,
      title: 'Kit de Herramientas 40 Días',
      description: 'Conjunto completo de recursos para el plan de transformación de 40 días.',
      type: 'premium',
      imageUrl: '/images/recursos/kit-40.png',
      link: '#'
    }
  ]

  const filteredResources = resources.filter(resource => 
    filter === 'all' ? true : resource.type === filter
  )

  return (
    <>
      <Header />
      <main className="min-h-screen bg-neutral-900 pt-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-center text-white mb-4">
            Recursos de Transformación Digital
          </h1>
          <p className="text-xl text-center text-neutral-400 mb-12">
            Herramientas y guías para tu proceso de transformación
          </p>

          {/* Filtros */}
          <div className="flex justify-center space-x-4 mb-12">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-full transition-colors ${
                filter === 'all'
                  ? 'bg-purple-600 text-white'
                  : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setFilter('free')}
              className={`px-6 py-2 rounded-full transition-colors ${
                filter === 'free'
                  ? 'bg-purple-600 text-white'
                  : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
              }`}
            >
              Gratuitos
            </button>
            <button
              onClick={() => setFilter('premium')}
              className={`px-6 py-2 rounded-full transition-colors ${
                filter === 'premium'
                  ? 'bg-purple-600 text-white'
                  : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
              }`}
            >
              Premium
            </button>
          </div>

          {/* Grid de recursos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((resource) => (
              <div
                key={resource.id}
                className="bg-neutral-800 rounded-lg overflow-hidden transition-transform hover:scale-105"
              >
                <div className="relative h-48">
                  <Image
                    src={resource.imageUrl}
                    alt={resource.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      resource.type === 'free'
                        ? 'bg-green-600 text-white'
                        : 'bg-purple-600 text-white'
                    }`}>
                      {resource.type === 'free' ? 'Gratuito' : 'Premium'}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">{resource.title}</h3>
                  <p className="text-neutral-400 mb-4">{resource.description}</p>
                  <a
                    href={resource.link}
                    className="inline-block w-full text-center bg-purple-600 text-white px-4 py-2 rounded-full hover:bg-purple-700 transition-colors"
                  >
                    Acceder al Recurso
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <DonationModal
        isOpen={isDonationModalOpen}
        onClose={() => setIsDonationModalOpen(false)}
      />
    </>
  );
}