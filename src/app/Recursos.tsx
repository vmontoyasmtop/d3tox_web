'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaLock, FaDownload, FaPlay, FaBook } from 'react-icons/fa';

interface ResourceCardProps {
  title: string;
  description: string;
  type: 'download' | 'video' | 'guide';
  isPremium: boolean;
  imageUrl: string;
  link: string;
}

const ResourceCard = ({ title, description, type, isPremium, imageUrl, link }: ResourceCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-neutral-200">
      <div className="relative h-48">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover"
        />
        {isPremium && (
          <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
            <FaLock className="mr-1" size={12} />
            Premium
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-neutral-600 mb-4">{description}</p>
        <Link
          href={link}
          className={`inline-flex items-center ${
            isPremium 
              ? 'bg-yellow-500 hover:bg-yellow-600' 
              : 'bg-purple-600 hover:bg-purple-700'
          } text-white px-4 py-2 rounded-full transition-colors`}
        >
          {type === 'download' && <FaDownload className="mr-2" />}
          {type === 'video' && <FaPlay className="mr-2" />}
          {type === 'guide' && <FaBook className="mr-2" />}
          {isPremium ? 'Acceder' : 'Descargar'}
        </Link>
      </div>
    </div>
  );
};

export default function Recursos() {
  const [activeTab, setActiveTab] = useState('todos');

  const recursos = {
    gratuitos: [
      {
        title: "Guía de Inicio",
        description: "Primeros pasos en tu camino de transformación",
        type: "guide",
        isPremium: false,
        imageUrl: "/images/recursos/guia-inicio.jpg",
        link: "/recursos/guia-inicio"
      },
      {
        title: "Devocional 7 Días",
        description: "Una semana de renovación mental",
        type: "download",
        isPremium: false,
        imageUrl: "/images/recursos/devocional.jpg",
        link: "/recursos/devocional-7-dias"
      },
      // Añade más recursos gratuitos aquí
    ],
    premium: [
      {
        title: "Curso Completo d3tox",
        description: "Programa integral de 90 días",
        type: "video",
        isPremium: true,
        imageUrl: "/images/recursos/curso-completo.jpg",
        link: "/recursos/curso-completo"
      },
      {
        title: "Manual de Liberación",
        description: "Guía práctica para la libertad en Cristo",
        type: "download",
        isPremium: true,
        imageUrl: "/images/recursos/manual-liberacion.jpg",
        link: "/recursos/manual-liberacion"
      },
      // Añade más recursos premium aquí
    ]
  };

  return (
    <div className="min-h-screen bg-white pt-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-6">Recursos d3tox</h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Herramientas prácticas para tu transformación espiritual y renovación mental
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-lg border border-neutral-200 p-1 bg-white">
            <button
              onClick={() => setActiveTab('todos')}
              className={`px-6 py-2 rounded-md ${
                activeTab === 'todos'
                  ? 'bg-purple-600 text-white'
                  : 'text-neutral-700 hover:text-purple-600'
              } transition-colors`}
            >
              Todos
            </button>
            <button
              onClick={() => setActiveTab('gratuitos')}
              className={`px-6 py-2 rounded-md ${
                activeTab === 'gratuitos'
                  ? 'bg-purple-600 text-white'
                  : 'text-neutral-700 hover:text-purple-600'
              } transition-colors`}
            >
              Gratuitos
            </button>
            <button
              onClick={() => setActiveTab('premium')}
              className={`px-6 py-2 rounded-md ${
                activeTab === 'premium'
                  ? 'bg-purple-600 text-white'
                  : 'text-neutral-700 hover:text-purple-600'
              } transition-colors`}
            >
              Premium
            </button>
          </div>
        </div>

        {/* Grid de recursos */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {activeTab === 'todos' && [
            ...recursos.gratuitos,
            ...recursos.premium
          ].map((recurso, index) => (
            <ResourceCard
              key={index}
              title={recurso.title}
              description={recurso.description}
              type={recurso.type as 'download' | 'video' | 'guide'}
              isPremium={recurso.isPremium}
              imageUrl={recurso.imageUrl}
              link={recurso.link}
            />
          ))}
          {activeTab === 'gratuitos' && recursos.gratuitos.map((recurso, index) => (
            <ResourceCard
              key={index}
              title={recurso.title}
              description={recurso.description}
              type={recurso.type as 'download' | 'video' | 'guide'}
              isPremium={recurso.isPremium}
              imageUrl={recurso.imageUrl}
              link={recurso.link}
            />
          ))}
          {activeTab === 'premium' && recursos.premium.map((recurso, index) => (
            <ResourceCard
              key={index}
              title={recurso.title}
              description={recurso.description}
              type={recurso.type as 'download' | 'video' | 'guide'}
              isPremium={recurso.isPremium}
              imageUrl={recurso.imageUrl}
              link={recurso.link}
            />
          ))}
        </div>
      </div>
    </div>
  );
}