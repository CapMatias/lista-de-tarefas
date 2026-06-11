import React from 'react';
import { HeaderContainer, Titulo, BotaoTema } from '../styles/components/Header.styles';

const Header = ({ toggleTheme, theme }) => {
  return (
    <HeaderContainer>
      <Titulo>Lista de Tarefas</Titulo>
      <BotaoTema onClick={toggleTheme}>
        {theme === 'light' ? '🌙 Modo Escuro' : '☀️ Modo Claro'}
      </BotaoTema>
    </HeaderContainer>
  );
};

export default Header;
