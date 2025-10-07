'use client'

import React from 'react'

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DonationModal: React.FC<DonationModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
        <h3 className="text-2xl font-bold mb-4">Apoya Este Ministerio</h3>
        <p className="mb-6 text-gray-600">
          Tu donación nos ayuda a seguir llevando el mensaje de libertad y transformación a más personas.
          "El que comenzó en vosotros la buena obra, la perfeccionará" - Filipenses 1:6
        </p>
        <div className="space-y-4">
          <div className="border rounded p-4">
            <h4 className="font-semibold mb-2">Datos Bancarios</h4>
            <p className="text-sm text-gray-600">Banco: [Nombre del Banco]</p>
            <p className="text-sm text-gray-600">Cuenta: [Número de Cuenta]</p>
            <p className="text-sm text-gray-600">Titular: [Nombre del Titular]</p>
          </div>
          <div className="border rounded p-4">
            <h4 className="font-semibold mb-2">PayPal</h4>
            <p className="text-sm text-gray-600">[Correo de PayPal]</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="mt-6 w-full bg-neutral-900 text-white py-2 rounded hover:bg-neutral-800 transition-colors"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
};
