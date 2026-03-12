const weatherDiv = document.getElementById("weather");
const loading = document.getElementById("loading");

const cities = [
  {name:"Delhi", lat:28.61, lon:77.20},
  {name:"London", lat:51.50, lon:-0.12},
  {name:"Tokyo", lat:35.67, lon:139.65}
];

function getEmoji(code){
  if(code === 0) return "☀️";
  if(code <= 3) return "⛅";
  if(code <= 48) return "☁️";
  if(code <= 67) return "🌧️";
  return "🌦️";
}

async function fetchWeather(){

  try{

    const requests = cities.map(city =>
      fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`)
      .then(res => res.json())
    );

    const results = await Promise.all(requests);

    loading.style.display = "none";

    results.forEach((data,index)=>{

      const city = cities[index];
      const temp = data.current_weather.temperature;
      const code = data.current_weather.weathercode;

      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <h3>${city.name}</h3>
        <p>${getEmoji(code)}</p>
        <p>${temp} °C</p>
      `;

      weatherDiv.appendChild(card);

    });

  }catch(err){
    loading.innerHTML = "Error loading weather";
    loading.className = "error";
  }

}

fetchWeather();