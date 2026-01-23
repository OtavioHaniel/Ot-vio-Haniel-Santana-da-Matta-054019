import React, { useState } from 'react';
import { petService, type Pet } from '../services/PetService';

const PetForm: React.FC = () => {
  const [nome, setNome] = useState('');
  const [especie, setEspecie] = useState('');
  const [raca, setRaca] = useState('');
  const [idade, setIdade] = useState<number>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const novoPet: Pet = { nome, especie, raca, idade };
    
    // Chamando o serviço que criamos anteriormente
    petService.addPet(novoPet);
    
    // Limpar os campos após o cadastro
    setNome(''); setEspecie(''); setRaca(''); setIdade(0);
  };

  return (
    <div className="p-6 bg-white shadow-md rounded-lg mb-8 border border-gray-200">
      <h2 className="text-xl font-bold text-blue-700 mb-4">Cadastrar Novo Pet</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input type="text" placeholder="Nome do Pet" value={nome} onChange={(e) => setNome(e.target.value)} className="p-2 border rounded" required />
        <input type="text" placeholder="Espécie" value={especie} onChange={(e) => setEspecie(e.target.value)} className="p-2 border rounded" required />
        <input type="text" placeholder="Raça" value={raca} onChange={(e) => setRaca(e.target.value)} className="p-2 border rounded" required />
        <input type="number" placeholder="Idade" value={idade} onChange={(e) => setIdade(Number(e.target.value))} className="p-2 border rounded" required />
        <button type="submit" className="md:col-span-2 bg-blue-600 text-white font-bold py-2 rounded hover:bg-blue-700 transition-colors">
          Adicionar à Lista (Reativo)
        </button>
      </form>
    </div>
  );
};

export default PetForm;