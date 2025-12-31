export async function getWeather() {
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=-23.55&longitude=-46.63&current_weather=true&timezone=America/Sao_Paulo";

  const res = await fetch(url);
  const data = await res.json();

  const code = data.current_weather.weathercode;

  const map: Record<number, string> = {
    0: "Céu limpo ☀️",
    1: "Pouco nublado 🌤️",
    2: "Parcialmente nublado ⛅",
    3: "Nublado ☁️",
    61: "Chuva 🌧️",
    95: "Tempestade ⛈️",
  };

  return {
    temp: data.current_weather.temperature,
    desc: map[code] || "Clima indefinido",
  };
}
