export async function Fetchplant(){
    try{
        const response = await fetch('./data/plants.json')
        if(!response.ok)
            throw new Error(`HTTP ERROR ${response.status}`)
        const data = await response.json()
        return data.plants}
    catch (err){
        throw err
    }}

export async function getCoordinates(city) {
    try{
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr`)
        if(!response.ok){
            throw new Error(`Http Error ${response.status}`)
        }
        const data = await response.json()
        if(!data.results || data.results.length === 0)
            throw new Error('City not found')
        let objet = {
            latitude : data.results[0].latitude,
            longitude : data.results[0].longitude
        }
        return objet
    }
    catch(error){
        throw error
    }
}
export async function getWeather(latitude, longitude){
    try{
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m&daily=precipitation_sum&forecast_days=1&timezone=auto`)
        if(!response.ok)
            throw new Error(`HTTP Error ${response.status}`)
        const data = await response.json()
        console.log(data)
        return {
            ...data.current,
            precipitation: data.daily.precipitation_sum[0]
        }
    }
    catch(err){
        throw err
    }
}
