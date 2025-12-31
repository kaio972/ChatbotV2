# ChatbootV2

**Autor:** Kaio Eduardo  
**Idade:** 15 anos  
**Descrição:** Evolução do ChatbootV1, agora em **React + TypeScript**. Protótipo de chatbot interativo, com design fiel ao V1 criado no Figma, limite de mensagens, botão de reset e clima real integrado.  

Este projeto é um **protótipo funcional**, feito para aprendizado e demonstração de integração de front-end com APIs externas.

---

## 🔗 Design
O design das telas foi criado no Figma, mantendo identidade visual do V1:  
[Link do Figma](https://www.figma.com/make/0jP7dHZNuatYrT291OhZGt/Tela-de-Entrada-ChatbootV1?t=CWg9WmA9lJrXJQ6x-1)

- Tela inicial com logo animada, input de nome, botão "Entrar" e pontos animados
- Tela de chat com fundo animado 3D, bola de fogo roxa e cards para interações
- Layout **responsivo** para desktop e celular
- Gradientes e efeitos glassmorphism mantidos

---

## 🛠 Tecnologias utilizadas
- **React 18** + **TypeScript**: front-end modular e tipado
- **CSS3**: gradientes, animações, glassmorphism
- **Vite**: bundler rápido e moderno
- **LocalStorage**: para salvar nome do usuário
- **OpenWeather API**: obtenção de clima real em São Paulo
- **Git & GitHub**: versionamento e deploy
- **Vercel**: deploy online fácil e rápido

---

## 🎯 Funcionalidades

### Tela Inicial (`Home`)
- Input para digitar o nome do usuário
- Botão "Entrar" com efeito hover
- Logo animada do robô (colocada na pasta `public/`)
- Pontos animados decorativos
- Fundo com gradiente radial + linear
- Responsivo para dispositivos móveis e desktop

### Tela do Chat (`Chat`)
- Saudação personalizada: “Olá, [nome] 👋”
- 3 opções principais:
  1. **Bom dia:** mensagens motivacionais aleatórias (5 mensagens)
  2. **Como está o dia?:** mostra hora atual, dia da semana e **clima real em São Paulo**
  3. **Front-end:** apresenta linguagens (HTML, CSS, JavaScript, React, TypeScript) e explicações detalhadas, selecionáveis por botão
- **Botão Reset**: reinicia o chat e volta para a tela inicial
- Limite de **5 mensagens por vez** no chat
- Mensagens aparecem com **animação fade-in**
- Front-end modular, fácil de expandir e manter
- Fundo animado em 3D + bola de fogo roxa em movimento

---

## 🌐 Clima Real
O clima é obtido através da **OpenWeather API**:

- Cidade fixa: **São Paulo, Brasil**
- Exibe: descrição do clima + temperatura em °C
- Atualiza ao clicar na opção “Como está o dia?”
- Exemplo de resposta:  
