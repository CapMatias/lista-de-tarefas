import React from 'react';
import { ContainerFiltros, BotaoFiltro } from '../styles/components/Tarefa.styles';

const Filtros = ({ filter, setFilter }) => {
  const options = [
    { value: 'all', label: 'Todas' },
    { value: 'active', label: 'Ativas' },
    { value: 'completed', label: 'Concluídas' },
  ];

  return (
    <ContainerFiltros>
      {options.map(opt => (
        <BotaoFiltro 
          key={opt.value} 
          active={filter === opt.value} 
          onClick={() => setFilter(opt.value)}
        >
          {opt.label}
        </BotaoFiltro>
      ))}
    </ContainerFiltros>
  );
};

export default Filtros;
