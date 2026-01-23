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
          <div key={pet.id} className="bg-white rounded-lg shadow-md p-4 border-l-4 border-green-500">
            <h3 className="text-xl font-semibold text-gray-800">{pet.nome}</h3>
            <p className="text-gray-600">Espécie: {pet.especie} | Raça: {pet.raca}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PetList;