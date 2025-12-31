type Props = {
  onEnter: (name: string) => void;
};

export default function Home({ onEnter }: Props) {
  function handleClick() {
    const input = document.querySelector<HTMLInputElement>(".input-name");
    if (!input || input.value.trim() === "") return;
    onEnter(input.value.trim());
  }

  return (
    <div className="container">
      <div className="logo-wrapper">
        <img src="/Robot.png" alt="Logo robô" className="logo" />
      </div>

      <h1 className="title">ChatbootV2</h1>
      <p className="subtitle">Bem-vindo ao futuro das conversas</p>

      <input className="input-name" placeholder="Digite seu nome..." />

      <button className="btn-enter" onClick={handleClick}>
        Entrar
      </button>

      <div className="dots">
        <span></span>
        <span className="active"></span>
        <span></span>
      </div>
    </div>
  );
}
