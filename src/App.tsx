import PetForm from './components/PetForm'
import PetList from './components/PetList'

function App() {
  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-extrabold text-center text-gray-900 my-8">
        Sistema Gerenciador de Pets - SEPLAG
      </h1>
      <PetForm />
      <PetList />
    </div>
  )
}

export default App
