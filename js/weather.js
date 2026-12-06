import { getCoordinates, getWeather } from "./api.js"
import { saveCity } from "./storage.js"
const temperature = document.getElementById("temperature")
const windSpeed = document.getElementById("wind-speed")
const precipitation = document.getElementById("precipitation")
const weatherCity = document.getElementById("weather-city")
const weatherForm = document.getElementById("weather-form")
const cityInput = document.getElementById("city-input")
const weatherAdvice = document.getElementById("weather-advice")
const weatherLoader = document.getElementById("weather-loader")
const weatherContent = document.getElementById("weather-content")
const weatherError = document.getElementById("weather-error")
export async function displayWeather(city){
    try{
        weatherLoader.classList.remove('hidden')
        weatherError.classList.add('hidden')
        weatherContent.classList.add('hidden')
        const cordonnes = await getCoordinates(city)
        const result = await  getWeather(cordonnes.latitude,cordonnes.longitude)
        temperature.textContent = result.temperature_2m
        windSpeed.textContent = result.wind_speed_10m 
        precipitation.textContent = result.precipitation
        weatherCity.textContent = city
        if(result.precipitation > 0)
            weatherAdvice.textContent = "Reduce outdoor watering"
        else if(result.temperature_2m >= 30)
            weatherAdvice.textContent = "Monitor plant hydration"
        else if(result.wind_speed_10m >= 40)
            weatherAdvice.textContent = "Protect fragile plants"
        else if(result.temperature_2m <= 5)
            weatherAdvice.textContent = "Protect plants from cold"
        else
            weatherAdvice.textContent = "Good conditions for plant care"
        weatherContent.classList.remove('hidden')
        saveCity(city)
    }
    catch(err){
        weatherError.textContent = err.message
        weatherError.classList.remove('hidden')
        weatherContent.classList.add('hidden')
    }
    finally{
        weatherLoader.classList.add('hidden')
    }
}
export function initWeather(){
    weatherForm.addEventListener('submit', (e)=>{
        e.preventDefault()
        const city = cityInput.value.trim()
        if(!city) return
        displayWeather(city)
    })
}