import React, { useEffect, useState } from 'react';
import { petService, type Pet } from '../services/PetService';

const PetList: React.FC = () => {
  const [pets, setPets] = useState<Pet[]>([]);

  useEffect(() => {
    // Se inscrevendo no BehaviorSubject para receber atualizações em tempo real
    const subscription = petService.pets$.subscribe(data => {
      setPets(data);
    });

    // Limpeza da memória ao fechar o componente
    return () => subscription.unsubscribe();
  }, []);

  return (
    <div className="p-6 bg-gray-50">
      <h2 className="text-2xl font-bold text-blue-800 mb-6">Listagem de Pets (Reativo)</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {pets.map(pet => (
  <div key={pet.id} className="bg-white rounded-lg shadow-md p-4 border-l-4 border-green-500 flex justify-between items-center">
    <div>
      <h3 className="text-xl font-semibold text-gray-800">{pet.nome}</h3>
      <p className="text-gray-600">Espécie: {pet.especie} | Raça: {pet.raca}</p>
    </div>
    
    {/* Botão de Excluir (A Borracha) */}
    <button 
      onClick={() => pet.id && petService.deletePet(pet.id)}
      className="bg-red-100 text-red-600 hover:bg-red-600 hover:text-white p-2 rounded-full transition-colors"
      title="Excluir Pet"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="Status19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
      </svg>
    </button>
  </div>
))}
      </div>
    </div>
  );
};

export default PetList;