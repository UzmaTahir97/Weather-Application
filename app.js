const apiKey= "8fb0da231f6d6e1ecc781076c46fb45b";
function getWeather(){
    let city =document.getElementById("city").value.trim();
if(!city) return alert ("enter your city name");
fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
.then(response => response.json())
.then(data=>{
document.getElementById("result").innerHTML=data.cod !=200? " ❌ city not found" :
`<h3>${data.name}</h3>
 <h3>🌡️  Temperature :${data.main.temp} </h3>
 <h3>💧  Humidity :${data.main.humidity}</h3>
 <h3>🌥️  Status :${data.weather[0].main}</h3>`
});
}