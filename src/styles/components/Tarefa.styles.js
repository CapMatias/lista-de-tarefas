import styled from 'styled-components';

export const ContainerListaTarefas = styled.ul`
  list-style: none;
  padding: 0;
  margin: 2rem 0;
  max-width: 600px;
  margin: 2rem auto;
`;

export const ContainerItemTarefa = styled.li`
  background: ${({ theme }) => theme.secondary};
  color: ${({ theme }) => theme.text};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  margin-bottom: 0.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  transition: transform 0.1s;

  &:hover {
    transform: scale(1.01);
  }
`;

export const TextoTarefa = styled.span`
  flex: 1;
  margin: 0 1rem;
  text-decoration: ${props => props.completed ? 'line-through' : 'none'};
  opacity: ${props => props.completed ? 0.6 : 1};
`;

export const BotaoExcluir = styled.button`
  background-color: ${({ theme }) => theme.danger};
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
`;

export const ContainerFormulario = styled.form`
  display: flex;
  gap: 10px;
  max-width: 600px;
  margin: 0 auto 2rem auto;
  padding: 0 1rem;
`;

export const InputTarefa = styled.input`
  flex: 1;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  background: ${({ theme }) => theme.secondary};
  color: ${({ theme }) => theme.text};
`;

export const BotaoAdicionar = styled.button`
  background-color: ${({ theme }) => theme.primary};
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
`;

export const ContainerFiltros = styled.div`
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 2rem;
`;

export const BotaoFiltro = styled.button`
  background: ${props => props.active ? props.theme.primary : props.theme.secondary};
  color: ${props => props.active ? 'white' : props.theme.text};
  border: 1px solid ${props => props.theme.primary};
  padding: 5px 15px;
  border-radius: 15px;
  cursor: pointer;
  transition: all 0.2s;
`;
