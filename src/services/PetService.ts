import { BehaviorSubject } from 'rxjs';
import { api } from './api';

export interface Pet {
  id?: number;
  nome: string;
  especie: string;
  raca: string;
  idade: number;
}

class PetService {
  private petsSubject = new BehaviorSubject<Pet[]>([]);
  public pets$ = this.petsSubject.asObservable();

  constructor() {
    this.buscarTodos(); // Assim que o castelo abre, ele liga para buscar os pets
  }

  // Busca a lista que já existe lá no computador central
  async buscarTodos() {
    try {
      const resposta = await api.get('/pets');
      this.petsSubject.next(resposta.data);
    } catch (erro) {
      console.error("Erro ao buscar pets:", erro);
    }
  }

  // Envia um novo pet pelo telefone para o computador central
  async addPet(pet: Pet) {
    try {
      await api.post('/pets', pet);
      this.buscarTodos(); // Atualiza a lista para mostrar o novo amiguinho
    } catch (erro) {
      console.error("Erro ao salvar pet:", erro);
    }
  }
}

export const petService = new PetService();
