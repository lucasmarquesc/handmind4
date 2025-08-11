// src/App.tsx

// 1. useEffect é importado do React
import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

import ModuleCard, { type ModuleData } from './components/ModuleCard';
import ModuleForm, { type ModuleFormData } from './components/ModuleForm';

// Dados iniciais agora são uma constante separada
const initialModulesData: ModuleData[] = [
    {
      id: 1,
      title: "Alfabeto Manual",
      description: "Aprenda os sinais que representam cada letra do alfabeto.",
      level: 1,
      imageUrl: "images/alfabeto.png",
      isLocked: false,
    },
    {
      id: 2,
      title: "Saudações",
      description: "Comunique-se com 'Oi', 'Tudo bem?', 'Bom dia' e mais.",
      level: 2,
      imageUrl: "images/saudacoes.png",
      isLocked: false,
    }
];

function App() {
    const appTitle: string = "HandMind";
    const subTitle: string = "Plataforma de Ensino Interativo de Libras";

    // O estado de 'modules' começa como um array vazio
    const [modules, setModules] = useState<ModuleData[]>([]);
    // 2. Novo estado para controlar a tela de carregamento
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [searchTerm, setSearchTerm] = useState('');

    // --- NOVO: Efeito para carregar dados iniciais (simulado) ---
    useEffect(() => {
        // Roda APENAS UMA VEZ, após a primeira renderização, pois o array de dependências é vazio []
        setIsLoading(true);
        console.log("useEffect (Carregamento): Buscando módulos...");
        
        // Simula uma requisição de rede com 2 segundos de duração
        const timer = setTimeout(() => {
            setModules(initialModulesData);
            setIsLoading(false);
            console.log("useEffect (Carregamento): Módulos carregados com sucesso!");
        }, 1500);

        return () => clearTimeout(timer); // Limpa o timer se o componente for desmontado
    }, []);

    // --- NOVO: Efeito para atualizar o título da aba com o termo de busca ---
    useEffect(() => {
        // Roda toda vez que o estado 'searchTerm' mudar
        if (searchTerm) {
            document.title = `Buscando: ${searchTerm} - HandMind`;
        } else {
            document.title = 'HandMind - Módulos';
        }
        // A função de cleanup é executada antes da próxima execução do efeito ou na desmontagem
        return () => {
            console.log(`Cleanup do useEffect de Título. Termo anterior era: '${searchTerm}'`);
        };
    }, [searchTerm]);


    const handleAddModule = (newModuleData: ModuleFormData) => {
        const newModuleWithId: ModuleData = {
            ...newModuleData,
            id: modules.length > 0 ? Math.max(...modules.map(m => m.id)) + 1 : 1,
        };
        setModules(prevModules => [...prevModules, newModuleWithId]);
    };

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(event.target.value);
    };

    const filteredModules = modules.filter(module =>
        module.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // 3. Renderização condicional para a tela de carregamento
    if (isLoading) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <div className="text-center">
                    <div className="spinner-border text-primary" role="status" style={{width: '3rem', height: '3rem'}}>
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <h2 className="mt-3">Carregando módulos...</h2>
                </div>
            </div>
        );
    }

    return (
        <div className="container-fluid bg-light min-vh-100">
            <header className="py-4 px-3 mb-4 text-white text-center shadow-sm" style={{ backgroundColor: '#005f73' }}>
                <div className="container">
                    <h1 className="display-4 fw-bold">{appTitle}</h1>
                    <p className="lead col-lg-8 mx-auto">{subTitle}</p>
                </div>
            </header>

            <main className="container">
                <div className="row">
                    {/* Coluna para o formulário */}
                    <div className="col-lg-5 mb-4 mb-lg-0">
                        <ModuleForm onAddModule={handleAddModule} />
                    </div>

                    {/* Coluna para a busca e listagem de módulos */}
                    <div className="col-lg-7">
                        <section className="mb-4 p-3 card shadow-sm">
                            <h3 className="mb-3 text-center">Buscar Módulo</h3>
                            <div className="input-group">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Digite o nome do módulo..."
                                    value={searchTerm}
                                    onChange={handleSearchChange}
                                />
                                <span className="input-group-text">
                                    <i className="bi bi-search"></i>
                                </span>
                            </div>
                        </section>
                        
                        <h2 className="text-center mb-4">Módulos Disponíveis ({filteredModules.length})</h2>
                        <div className="row">
                            {filteredModules.length > 0 ? (
                                filteredModules.map(module => (
                                    <ModuleCard key={module.id} module={module} />
                                ))
                            ) : (
                                <div className="col-12 text-center">
                                     <div className="alert alert-warning" role="alert">
                                        Nenhum módulo encontrado com o termo "{searchTerm}".
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <footer className="mt-5 py-4 border-top bg-white">
                <p className="text-center text-muted">© {new Date().getFullYear()} HandMind App.</p>
            </footer>
        </div>
    );
}

export default App;