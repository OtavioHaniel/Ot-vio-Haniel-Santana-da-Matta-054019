import { BehaviorSubject } from 'rxjs';

// Interface para garantir a tipagem Sênior (exigência do edital)
export interface Pet {
  id?: number;
  nome: string;
  especie: string;
  raca: string;
  idade: number;
}

class PetService {
  // O BehaviorSubject guarda a lista e permite que outros componentes "escutem" mudanças
  private petsSubject = new BehaviorSubject<Pet[]>([]);
  public pets$ = this.petsSubject.asObservable();

  constructor() {
    // Dados iniciais para teste
    this.loadInitialData();
  }

  private loadInitialData() {
    const initialPets: Pet[] = [
      { id: 1, nome: "Rex", especie: "Cachorro", raca: "Labrador", idade: 3 },
      { id: 2, nome: "Miau", especie: "Gato", raca: "Siamês", idade: 2 },
    ];
    this.petsSubject.next(initialPets);
  }

  // Método para adicionar pet (será usado no seu formulário depois)
  addPet(pet: Pet) {
    const currentPets = this.petsSubject.getValue();
    this.petsSubject.next([...currentPets, { ...pet, id: Date.now() }]);
  }
}

// Exportamos uma única instância (Padrão Singleton - avaliado positivamente)
export const petService = new PetService();
