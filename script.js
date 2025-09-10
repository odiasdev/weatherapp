async function getWeather() {
  const cityInput = document.getElementById("city");
  const city = cityInput.value;
  const resultDiv = document.getElementById("result");
  const errorP = document.getElementById("message-error");
  const apiKey = API_KEY; 

  // 1. Reseta a interface a cada nova busca
  resultDiv.classList.add("hidden");
  errorP.classList.add("hidden");

  // 2. Validação inicial
  if (!city) {
    errorP.innerText = "Por favor, digite uma cidade.";
    errorP.classList.remove("hidden"); // Mostra o erro
    return;
  }

  try {
    // Busca as coordenadas da cidade
    const geoRes = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`
    );
    const geoData = await geoRes.json();

    // 3. Lança um erro se a cidade não for encontrada, interrompendo a execução
    if (!geoData || geoData.length === 0) {
      throw new Error("Cidade não encontrada");
    }

    const { lat, lon, name: cityName } = geoData[0];

    // Busca o clima usando as coordenadas
    const weatherRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=pt_br`
    );

    // 4. Lança um erro se a resposta da API não for bem-sucedida
    if (!weatherRes.ok) {
      throw new Error("Não foi possível obter os dados do clima.");
    }

    const weatherData = await weatherRes.json();

    // IMPLEMENTAÇÃO DO HORÁRIO LOCAL
    const utcTime = new Date().getTime();
    const localOffset = new Date().getTimezoneOffset() * 60000;
    const cityTime = new Date(
      utcTime + localOffset + weatherData.timezone * 1000
    );
    const hours = cityTime.getHours().toString().padStart(2, "0");
    const minutes = cityTime.getMinutes().toString().padStart(2, "0");
    const formattedTime = `${hours}:${minutes}`;

    // Preenche os elementos do HTML com os dados da API
    document.getElementById("city-name").innerText = cityName;
    document.getElementById(
      "local-time"
    ).innerText = `Horário local: ${formattedTime}`;
    document.getElementById("temperature").innerText = `${Math.round(
      weatherData.main.temp
    )}°C`;
    document.getElementById("description").innerText =
      weatherData.weather[0].description;
    document.getElementById(
      "humidity"
    ).innerText = `${weatherData.main.humidity}%`;
    document.getElementById("wind-speed").innerText = `${Math.round(
      weatherData.wind.speed * 3.6
    )} km/h`;

    // 5. Mostra o container de resultados apenas em caso de sucesso
    resultDiv.classList.remove("hidden");
  } catch (error) {
    // 6. Centraliza a exibição de todos os erros aqui
    errorP.innerText = error.message;
    errorP.classList.remove("hidden"); // Mostra o erro
  }
}
