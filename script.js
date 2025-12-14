let API_KEY = "e90f3864f85797396bcf63529ee00a79";

const searchBtn= document.getElementById("searchBtn")

searchBtn.addEventListener("click",() =>{
   const city= document.getElementById("cityInput").value.trim() // renvoie le texte tapé par l'utilisateur
   if(!city){
      alert("Entrez une ville") 
      return
   }
   fetchWeather(city)
});


function fetchWeather(city){
fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
 .then(response=>  {
    if (!response.ok) {
        alert("Ville non trouvée");
        return;
   } else{
      return response.json()
   }
    })
.then (data=> displayWeather(data))
.catch(error=>console.log(error.message));

}


function displayWeather(data) {
    console.log(data)
    
    const weatherdiv= document.getElementById("weather")

    let iconCode = data.weather[0].icon
    let iconURL= `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

     weatherdiv.innerHTML = `
                <div class="weather-card">

                    <div class="weather-left">
                        <p>${data.weather[0].description}</p>
                        <img src="${iconURL}" alt="weather icon" class= "weather-icon">
                    </div>

                    <div class="divider"></div>

                    <div class="weather-right">
                        <h2>${data.name}</h2>
                        <h1>${data.main.temp}°C</h1>
                        <p>Humidité : ${data.main.humidity}%</p>
                    </div>

                </div>
            `;
            
       
        }
    
        

