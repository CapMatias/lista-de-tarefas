import React, { useState } from 'react';
import { ContainerFormulario, InputTarefa, BotaoAdicionar } from '../styles/components/Tarefa.styles';

const FormularioTarefa = ({ addTarefa }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      addTarefa(text);
      setText('');
    }
  };

  return (
    <ContainerFormulario onSubmit={handleSubmit}>
      <InputTarefa 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Adicione uma nova tarefa..." 
      />
      <BotaoAdicionar type="submit">Adicionar</BotaoAdicionar>
    </ContainerFormulario>
  );
};

export default FormularioTarefa;
