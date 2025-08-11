// src/components/ModuleForm.tsx

import React, { useState, useEffect } from 'react';
import {type ModuleData } from './ModuleCard';

// O tipo de dados do formulário omite o 'id', que será gerado pelo componente pai
export type ModuleFormData = Omit<ModuleData, 'id'>;

// Props do formulário: espera receber uma função de callback
interface ModuleFormProps {
    onAddModule: (module: ModuleFormData) => void;
}

function ModuleForm({ onAddModule }: ModuleFormProps) {
    // useState para controlar cada campo
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [level, setLevel] = useState('1');
    const [imageUrl, setImageUrl] = useState('');

    // useEffect para um efeito colateral: atualizar o título da aba do navegador
    useEffect(() => {
        if (title.trim()) {
            document.title = `Adicionando: ${title}`;
        } else {
            document.title = 'HandMind - Adicionar Módulo';
        }
    }, [title]); // Roda sempre que o estado 'title' mudar

    // Função para lidar com o envio do formulário
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault(); // Previne o recarregamento da página 

        const newModuleData: ModuleFormData = {
            title,
            description,
            level: parseInt(level, 10),
            imageUrl,
            isLocked: true // Novos módulos são bloqueados por padrão
        };

        // Chama o callback para enviar os dados para o componente pai 
        onAddModule(newModuleData);

        // Limpa o formulário
        setTitle('');
        setDescription('');
        setLevel('1');
        setImageUrl('');
    };

    return (
        <div className="card p-4 shadow">
            <h3 className="mb-3 text-center">Adicionar Novo Módulo</h3>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="title" className="form-label">Título do Módulo</label>
                    <input type="text" className="form-control" id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
                </div>
                <div className="mb-3">
                    <label htmlFor="description" className="form-label">Descrição</label>
                    <textarea className="form-control" id="description" value={description} onChange={(e) => setDescription(e.target.value)} required rows={3} />
                </div>
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label htmlFor="level" className="form-label">Nível</label>
                        <input type="number" className="form-control" id="level" value={level} onChange={(e) => setLevel(e.target.value)} required min="1" />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label htmlFor="imageUrl" className="form-label">URL da Imagem</label>
                        <input type="text" className="form-control" id="imageUrl" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="images/nome.png" required />
                    </div>
                </div>
                <button type="submit" className="btn btn-primary w-100">Adicionar Módulo</button>
            </form>
        </div>
    );
}

export default ModuleForm;