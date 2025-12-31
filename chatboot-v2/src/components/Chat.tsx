import { useState } from "react";

type Props = {
  username: string;
  onReset: () => void;
};

type Message = {
  id: number;       // obrigatório para o key
  text: string;
  sender: "bot";
};

export default function Chat({ username, onReset }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [showFrontendOptions, setShowFrontendOptions] = useState(false);

  const OPENWEATHER_KEY = "112f8162cf04e27b624dbc1bebf916eb"; // sua chave

  function addMessage(text: string) {
    setMessages(prev => {
      const updated: Message[] = [
        ...prev,
        { id: Date.now(), text, sender: "bot" } // agora coerente com o tipo
      ];
      return updated.slice(-5); // máximo 5 mensagens
    });
  }

  function bomDia() {
    const msgs = [
      `Bom dia, ${username}! ☀️ Que seu dia seja produtivo.`,
      `Bom diaaa, ${username}! 😄 Bora aprender algo novo?`,
      `Olá, ${username}! 🚀 Um novo dia começa agora.`,
      `Bom dia, ${username}! 💪 Foco e evolução.`,
      `Acordou pra vencer, ${username}! 🔥`
    ];
    setShowFrontendOptions(false);
    addMessage(msgs[Math.floor(Math.random() * msgs.length)]);
  }

  async function diaAtual() {
    setShowFrontendOptions(false);
    const now = new Date();
    const dias = ["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
    const dayName = dias[now.getDay()];
    const hour = now.getHours().toString().padStart(2,"0");
    const minute = now.getMinutes().toString().padStart(2,"0");

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=São Paulo,BR&units=metric&appid=${OPENWEATHER_KEY}&lang=pt_br`
      );
      const data = await res.json();

      if (data.cod !== 200) {
        addMessage(`Hoje é ${dayName}, agora são ${hour}:${minute} ⏰. Não foi possível obter o clima.`);
        return;
      }

      const clima = `${data.weather[0].description} 🌡️ ${Math.round(data.main.temp)}°C`;
      addMessage(`Hoje é ${dayName}, agora são ${hour}:${minute} ⏰.\nClima em São Paulo: ${clima}`);
    } catch (err) {
      addMessage(`Erro ao obter clima. Hoje é ${dayName}, agora são ${hour}:${minute} ⏰.`);
    }
  }

  function frontend() {
    setShowFrontendOptions(true);
    addMessage("Escolha uma tecnologia de Front-end 👇");
  }

  function explainTech(tech: string) {
    setShowFrontendOptions(false);
    const texts: Record<string,string> = {
      html: "HTML é a base de qualquer site.\nEle define a estrutura: textos, botões, imagens e formulários.\nSem HTML, nada aparece na tela.",
      css: "CSS cuida do visual do site.\nCores, fontes, animações e responsividade.\nÉ o que deixa tudo bonito e organizado.",
      js: "JavaScript dá vida ao site.\nCria interações, lógica, animações e comunicação com APIs.\nHoje é essencial.",
      react: "React é uma biblioteca moderna.\nUsada para criar interfaces rápidas e organizadas.\nMuito usada em projetos profissionais.",
      ts: "TypeScript é o JavaScript com tipos.\nEvita erros, melhora o código e deixa tudo mais profissional."
    };
    addMessage(texts[tech]);
  }

  return (
    <>
      <div className="background-3d"></div>
      <div className="background-3d second"></div>
      <div className="fire-ball"></div>

      <div className="chat-container">
        <h2 className="greeting">
          Olá, <span className="username">{username}</span> 👋
        </h2>

        <div className="options">
          <div className="option-card" onClick={bomDia}>☀️ Bom dia</div>
          <div className="option-card" onClick={diaAtual}>⏰ Como está o dia?</div>
          <div className="option-card" onClick={frontend}>💻 Front-end</div>
          <div className="option-card" onClick={onReset}>🔄 Reset</div>
        </div>

        {showFrontendOptions && (
          <div className="options">
            <div className="option-card" onClick={() => explainTech("html")}>HTML</div>
            <div className="option-card" onClick={() => explainTech("css")}>CSS</div>
            <div className="option-card" onClick={() => explainTech("js")}>JavaScript</div>
            <div className="option-card" onClick={() => explainTech("react")}>React</div>
            <div className="option-card" onClick={() => explainTech("ts")}>TypeScript</div>
          </div>
        )}

        <div className="chat-messages">
          {messages.map(msg => (
            <div key={msg.id} className="message bot">
              {msg.text}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
