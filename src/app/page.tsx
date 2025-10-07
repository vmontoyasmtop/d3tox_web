'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { FaDiscord, FaYoutube, FaBrain, FaPray, FaHeart, FaUsers, FaInstagram, FaTiktok, FaBars, FaTimes } from 'react-icons/fa'
import { DonationModal } from '@/components/DonationModal'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export default function Home() {
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false)

  return (
    <div className="min-h-screen">
      <Header />

      
      {/* Hero Section */}
      <section id="inicio" className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/crebro2.png"
            alt="Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/30 to-black/60"></div>
        </div>
        
        <div className="container mx-auto text-center relative z-10">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-6xl md:text-7xl font-display font-bold text-white mb-8 leading-tight tracking-tight drop-shadow-2xl">
              Libertad Transformadora
              <span className="block bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent drop-shadow-lg">
                en Cristo
              </span>
            </h1>
            <div className="mb-8">
              <p className="text-2xl text-white/95 mb-2 font-light drop-shadow-lg">
                <em>"Y conoceréis la verdad, y la verdad os hará libres"</em>
              </p>
              <p className="text-lg text-white/85 font-medium drop-shadow-md">Juan 8:32</p>
            </div>
            <p className="text-xl text-white/95 mb-12 leading-relaxed max-w-4xl mx-auto font-light drop-shadow-lg">
              <strong>Ministerio d3tox:</strong> {" "}
              Guiamos a las personas a experimentar la libertad transformadora de Cristo 
              mediante la <strong>renovación de la mente</strong>, integrando la verdad bíblica con principios 
              neurocientíficos para romper ataduras y vivir la plenitud del propósito divino.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => document.getElementById('planes')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-neutral-900 px-8 py-3 rounded-full font-semibold hover:bg-neutral-100 transition-colors shadow-lg"
              >
                Ver Planes
              </button>
              <button
                onClick={() => setIsDonationModalOpen(true)}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity shadow-lg"
              >
                Apoyar el Ministerio
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Fundamento Bíblico */}
      <section className="py-20 px-6 bg-neutral-50">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-12">Fundamento Bíblico Integral</h2>
            <div className="grid gap-8">
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <p className="text-xl italic mb-4">
                  "No os conforméis a este siglo, sino transformaos por medio de la renovación de vuestro entendimiento"
                </p>
                <p className="text-neutral-600">Romanos 12:2</p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <p className="text-xl italic mb-4">
                  "Si habéis resucitado con Cristo, buscad las cosas de arriba... vestíos del nuevo hombre"
                </p>
                <p className="text-neutral-600">Colosenses 3:1-17</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Misión y Visión */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="text-4xl text-purple-500 mb-4">🎯</div>
                <h3 className="text-2xl font-bold mb-4">Misión</h3>
                <p className="text-neutral-600">
                  Guiar a las personas a experimentar la libertad transformadora de Cristo mediante 
                  la renovación de la mente, integrando la verdad bíblica con principios neurocientíficos.
                </p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="text-4xl text-purple-500 mb-4">✨</div>
                <h3 className="text-2xl font-bold mb-4">Visión</h3>
                <p className="text-neutral-600">
                  Ser un ministerio líder en la restauración mental y espiritual donde cada persona 
                  descubra su identidad en Cristo y experimente sanidad integral.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Planes de Transformación */}
      <section id="planes" className="py-20 px-6 bg-neutral-900">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">Proceso D3tox</h2>
            <p className="text-xl text-neutral-400 max-w-3xl mx-auto">
              Un camino estructurado hacia la libertad digital y la renovación de la mente
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Plan 21 Días */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-neutral-200">
              <div className="p-8">
                <div className="text-4xl text-red-500 mb-4">🔥</div>
                <h3 className="text-2xl font-bold mb-4">Plan 21 Días</h3>
                <p className="text-lg font-semibold text-purple-600 mb-4">"Renovación Inicial"</p>
                <p className="text-neutral-600 mb-6">
                  Transformación por la renovación de tu entendimiento
                </p>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-2">Fase 1: CONCIENCIA</h4>
                    <ul className="space-y-2 text-neutral-600">
                      <li>• Identificación de patrones</li>
                      <li>• Autoevaluación espiritual</li>
                      <li>• Fundamentos bíblicos</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Fase 2: DESINTOXICACIÓN</h4>
                    <ul className="space-y-2 text-neutral-600">
                      <li>• Sustitución de hábitos</li>
                      <li>• Implementación bíblica</li>
                      <li>• Control de impulsos</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Fase 3: AFIANZAMIENTO</h4>
                    <ul className="space-y-2 text-neutral-600">
                      <li>• Nuevos patrones</li>
                      <li>• Integración comunitaria</li>
                      <li>• Celebración</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Plan 40 Días */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-neutral-200 transform scale-105">
              <div className="p-8">
                <div className="text-4xl text-yellow-500 mb-4">🌟</div>
                <h3 className="text-2xl font-bold mb-4">Plan 40 Días</h3>
                <p className="text-lg font-semibold text-purple-600 mb-4">"Transformación Profunda"</p>
                <p className="text-neutral-600 mb-6">
                  Buscando las cosas de arriba
                </p>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-2">Fase 1: MUERTE AL VIEJO</h4>
                    <ul className="space-y-2 text-neutral-600">
                      <li>• Renuncia a patrones</li>
                      <li>• Sanidad de heridas</li>
                      <li>• Liberación espiritual</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Fase 2: NUEVO HOMBRE</h4>
                    <ul className="space-y-2 text-neutral-600">
                      <li>• Identidad en Cristo</li>
                      <li>• Hábitos de santidad</li>
                      <li>• Servicio inicial</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Fase 3: FRUCTIFICACIÓN</h4>
                    <ul className="space-y-2 text-neutral-600">
                      <li>• Carácter cristiano</li>
                      <li>• Preparación ministerial</li>
                      <li>• Visión eterna</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Plan 90 Días */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-neutral-200">
              <div className="p-8">
                <div className="text-4xl text-blue-500 mb-4">💎</div>
                <h3 className="text-2xl font-bold mb-4">Plan 90 Días</h3>
                <p className="text-lg font-semibold text-purple-600 mb-4">"Discipulado Integral"</p>
                <p className="text-neutral-600 mb-6">
                  Todo en el nombre del Señor Jesús
                </p>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-2">Trimestre 1: LIBERACIÓN</h4>
                    <ul className="space-y-2 text-neutral-600">
                      <li>• Sanidad completa</li>
                      <li>• Disciplina espiritual</li>
                      <li>• Integración fe-ciencia</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Trimestre 2: COMUNIDAD</h4>
                    <ul className="space-y-2 text-neutral-600">
                      <li>• Grupos de apoyo</li>
                      <li>• Desarrollo de dones</li>
                      <li>• Servicio práctico</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Trimestre 3: MULTIPLICACIÓN</h4>
                    <ul className="space-y-2 text-neutral-600">
                      <li>• Liderazgo de grupos</li>
                      <li>• Proyecto ministerial</li>
                      <li>• Reproducción</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integración Neurociencia-Fe */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <div className="text-4xl mb-4">🧠</div>
              <h2 className="text-4xl font-bold mb-6">Integración Neurociencia-Fe</h2>
              <p className="text-xl text-neutral-600">
                Principios neurocientíficos aplicados a la transformación espiritual
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <FaBrain className="w-12 h-12 text-purple-500 mb-6" />
                <h3 className="text-xl font-bold mb-4">Neuroplasticidad</h3>
                <p className="text-neutral-600">
                  Cerebro moldeable por la Palabra de Dios, creando nuevas conexiones mediante la meditación bíblica
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <FaHeart className="w-12 h-12 text-purple-500 mb-6" />
                <h3 className="text-xl font-bold mb-4">Sistema de Recompensa</h3>
                <p className="text-neutral-600">
                  Dopamina sana mediante pensamientos piadosos, enfocados en recompensas eternas
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <FaPray className="w-12 h-12 text-purple-500 mb-6" />
                <h3 className="text-xl font-bold mb-4">Corteza Prefrontal</h3>
                <p className="text-neutral-600">
                  Área de decisiones fortalecida por la oración, desarrollando autocontrol espiritual
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comunidad Discord */}
      <section className="py-20 px-6 bg-neutral-900 text-white">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <FaDiscord className="w-16 h-16 mx-auto mb-8 text-purple-400" />
            <h2 className="text-4xl font-bold mb-6">Únete a Nuestra Comunidad</h2>
            <p className="text-xl text-neutral-300 mb-12">
              Conéctate con personas que comparten tu búsqueda de libertad y transformación en Cristo
            </p>
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-neutral-800 p-8 rounded-lg">
                <FaUsers className="w-12 h-12 text-purple-400 mx-auto mb-6" />
                <h3 className="text-xl font-bold mb-4">Grupos de Apoyo</h3>
                <p className="text-neutral-400">
                  Únete a grupos específicos para cada etapa de tu proceso de transformación
                </p>
              </div>
              <div className="bg-neutral-800 p-8 rounded-lg">
                <FaPray className="w-12 h-12 text-purple-400 mx-auto mb-6" />
                <h3 className="text-xl font-bold mb-4">Recursos Exclusivos</h3>
                <p className="text-neutral-400">
                  Accede a material especializado, devocionales y guías prácticas
                </p>
              </div>
            </div>
            <a
              href="https://discord.gg/4jZGYZHekE"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-700 transition-colors"
            >
              <FaDiscord className="mr-2" />
              Unirse a Discord
            </a>
          </div>
        </div>
      </section>

      {/* Sección de Video */}
      <section className="py-20 px-6 bg-neutral-50">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <FaYoutube className="w-16 h-16 mx-auto mb-8 text-red-600" />
            <h2 className="text-4xl font-bold mb-6">Nuestro Canal de YouTube</h2>
            <p className="text-xl text-neutral-600 mb-12">
              Descubre contenido inspirador y recursos para tu crecimiento espiritual
            </p>
            <div className="mb-12 relative aspect-video">
              <iframe
                className="w-full h-full absolute inset-0 rounded-xl shadow-lg"
                src="https://www.youtube.com/embed/tu-video-id"
                title="Video de Bienvenida - Ministerio d3tox"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <a
              href="https://www.youtube.com/@D3tox-jn832"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-red-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-red-700 transition-colors"
            >
              <FaYoutube className="mr-2" />
              Visitar Canal
            </a>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-20 px-6">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Contáctanos</h2>
            <p className="text-xl text-neutral-600 mb-12">
              ¿Tienes preguntas? Estamos aquí para ayudarte en tu camino de transformación
            </p>
            <div className="flex flex-col items-center space-y-4">
              <a
                href="mailto:contacto@ministeriodetox.com"
                className="text-lg text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                contacto@ministeriodetox.com
              </a>
              <div className="flex space-x-6">
                <a
                  href="https://discord.gg/4jZGYZHekE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-600 hover:text-neutral-900 transition-colors"
                >
                  <FaDiscord className="w-8 h-8" />
                </a>
                <a
                  href="https://www.youtube.com/@D3tox-jn832"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-600 hover:text-neutral-900 transition-colors"
                >
                  <FaYoutube className="w-8 h-8" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reemplazar el footer actual por el componente Footer */}
      <Footer />

      {/* Modal de Donación */}
      <DonationModal
        isOpen={isDonationModalOpen}
        onClose={() => setIsDonationModalOpen(false)}
      />
    </div>
  );
}