import React, { useState, useEffect } from 'react';
import { ThemeProvider } from 'styled-components';
import { lightTheme, darkTheme } from './styles/themes';
import { GlobalStyle } from './styles/GlobalStyle';
import Header from './components/Header';
import FormularioTarefa from './components/FormularioTarefa';
import TarefaItem from './components/TarefaItem';
import Filtros from './components/Filtros';
import { ContainerListaTarefas } from './styles/components/Tarefa.styles';

function App() {
  const [theme, setTheme] = useState('light');
  const [tarefas, setTarefas] = useState([]);
  const [filter, setFilter] = useState('all');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const addTarefa = (text) => {
    const newTarefa = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTarefas([...tarefas, newTarefa]);
  };

  const toggleTarefa = (id) => {
    setTarefas(tarefas.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const removeTarefa = (id) => {
    setTarefas(tarefas.filter(t => t.id !== id));
  };

  const filteredTarefas = tarefas.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  return (
    <ThemeProvider theme={theme === 'light' ? lightTheme : darkTheme}>
      <GlobalStyle />
      <Header toggleTheme={toggleTheme} theme={theme} />
      <div style={{ padding: '2rem 0' }}>
        <FormularioTarefa addTarefa={addTarefa} />
        <Filtros filter={filter} setFilter={setFilter} />
        <ContainerListaTarefas>
          {filteredTarefas.map(t => (
            <TarefaItem 
              key={t.id} 
              tarefa={t} 
              toggleTarefa={toggleTarefa} 
              removeTarefa={removeTarefa} 
            />
          ))}
          {filteredTarefas.length === 0 && (
            <p style={{ textAlign: 'center', opacity: 0.6 }}>Nenhuma tarefa encontrada.</p>
          )}
        </ContainerListaTarefas>
      </div>
    </ThemeProvider>
  );
}

export default App;
