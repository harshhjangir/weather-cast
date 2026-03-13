const apiKey = "bd72f9ededdb3408fed88507018aeaa9";

function updateTime(){
const now = new Date();
document.getElementById("dateTime").innerText =
now.toLocaleString();
}

async function getWeather(){

const city = document.getElementById("cityInput").value;

if(city==="") return;

showLoading();

try{

const res = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
);

if(!res.ok) throw new Error("City not found");

const data = await res.json();

displayWeather(data);
getForecast(city);

}catch(err){
showError("City not found");
}

}

function displayWeather(data){

document.getElementById("weatherBox").classList.remove("hidden");
document.getElementById("error").innerText="";

document.getElementById("cityName").innerText =
data.name;

document.getElementById("temperature").innerText =
`🌡 ${data.main.temp} °C`;

document.getElementById("humidity").innerText =
`💧 Humidity: ${data.main.humidity}%`;

document.getElementById("weatherIcon").src =
`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

updateTime();

hideLoading();

}

async function getForecast(city){

const res = await fetch(
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
);

const data = await res.json();

const forecastDiv = document.getElementById("forecast");
forecastDiv.innerHTML="";

for(let i=0;i<5;i++){

const day = data.list[i*8];

const div = document.createElement("div");
div.className="forecast-day";

div.innerHTML=`
<p>${new Date(day.dt_txt).toLocaleDateString()}</p>
<img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
<p>${day.main.temp}°C</p>
`;

forecastDiv.appendChild(div);

}

}

function getLocationWeather(){

navigator.geolocation.getCurrentPosition(async pos=>{

const lat = pos.coords.latitude;
const lon = pos.coords.longitude;

showLoading();

const res = await fetch(
`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
);

const data = await res.json();

displayWeather(data);

});

}

function toggleTheme(){

document.body.classList.toggle("dark");

}

function showLoading(){
document.getElementById("loading").classList.remove("hidden");
}

function hideLoading(){
document.getElementById("loading").classList.add("hidden");
}

function showError(msg){
document.getElementById("error").innerText=msg;
hideLoading();
}