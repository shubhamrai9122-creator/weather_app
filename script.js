const API_KEY = "cf73d38d029b5b594a52f8399a2f992f";
const form = document.querySelector("form");

checkData();

function checkData() {
  let data = JSON.parse(localStorage.getItem("weather"));
  if (data && data.main) {
    document.getElementById("container").innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <h4>${data.main.temp} °C</h4>
      <p>${data.weather[0].description}</p>
    `;
  }
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = e.target.children[0].value.trim();
  if (!city) return;
  await createWeatherUi(city);
  e.target.children[0].value = "";
});

async function createWeatherUi(city) {
  try {
    let data = await getWeather(city);
    if (data.cod !== 200) {
      document.getElementById("container").innerHTML = `<p>${data.message}</p>`;
      return;
    }
    localStorage.setItem("weather", JSON.stringify(data));
    document.getElementById("container").innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <h4>${data.main.temp} °C</h4>
      <p>${data.weather[0].description}</p>
    `;
  } catch (error) {
    document.getElementById("container").innerHTML = `<p>Error fetching weather</p>`;
  }
}

async function getWeather(city) {
  let res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  );
  let data = await res.json();
  console.log(data);
  return data;
}