export function savePlants(plants){
    localStorage.setItem('plants',JSON.stringify(plants))
}
export function loadPlants(){
    const data = localStorage.getItem('plants')
    if(data)
        return JSON.parse(data)
    else
        return null
}
export function saveCity(city){
    localStorage.setItem('city',city)
}
export function loadCity(){
    const data = localStorage.getItem('city')
    if(data)
        return data
    else
        return "safi"
}