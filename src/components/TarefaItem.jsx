import React from 'react';
import { ContainerItemTarefa, TextoTarefa, BotaoExcluir } from '../styles/components/Tarefa.styles';

const TarefaItem = ({ tarefa, toggleTarefa, removeTarefa }) => {
  return (
    <ContainerItemTarefa>
      <input 
        type="checkbox" 
        checked={tarefa.completed} 
        onChange={() => toggleTarefa(tarefa.id)} 
      />
      <TextoTarefa completed={tarefa.completed}>
        {tarefa.text}
      </TextoTarefa>
      <BotaoExcluir onClick={() => removeTarefa(tarefa.id)}>
        Excluir
      </BotaoExcluir>
    </ContainerItemTarefa>
  );
};

export default TarefaItem;
