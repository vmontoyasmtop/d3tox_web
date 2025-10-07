'use client'

import { FaDiscord, FaYoutube, FaInstagram, FaTiktok } from 'react-icons/fa'

export const Footer = () => {
  return (
    <footer className="bg-neutral-900 text-white py-12 px-6">
      <div className="container mx-auto">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Ministerio d3tox</h3>
          <p className="text-neutral-400 max-w-2xl mx-auto mb-8">
            Transformando vidas a través de la renovación de la mente y la verdad de Cristo
          </p>
          <p className="text-neutral-400 italic mb-8">
            "El que comenzó en vosotros la buena obra, la perfeccionará" - Filipenses 1:6
          </p>
          <div className="flex justify-center space-x-8 mb-8">
            <a
              href="https://www.youtube.com/@D3tox-jn832"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-red-500 transition-colors"
              title="YouTube"
            >
              <FaYoutube className="w-8 h-8" />
            </a>
            <a
              href="https://www.instagram.com/d3toxjn832/?utm_source=qr&igsh=YzdtOTgzajgxdHh1#"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-pink-500 transition-colors"
              title="Instagram"
            >
              <FaInstagram className="w-8 h-8" />
            </a>
            <a
              href="https://discord.gg/4jZGYZHekE"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-purple-500 transition-colors"
              title="Discord"
            >
              <FaDiscord className="w-8 h-8" />
            </a>
            <a
              href="https://tiktok.com/@d3toxjn832"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-white transition-colors"
              title="TikTok"
            >
              <FaTiktok className="w-8 h-8" />
            </a>
          </div>
          <div className="border-t border-neutral-800 pt-8">
            <p className="text-sm text-neutral-500">
              &copy; {new Date().getFullYear()} Ministerio d3tox. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};