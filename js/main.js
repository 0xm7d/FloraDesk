import { Fetchplant } from "./api.js";
import { renderplants } from "./ui.js";
import { Updatekpis } from "./dashboard.js";
import { Crud } from "./crud.js";
import { initFilters } from "./filters.js";
import { displayWeather,initWeather } from "./weather.js"
const inventoryLoader = document.getElementById("inventory-loader")
const inventoryError = document.getElementById("inventory-error")
try{
    inventoryLoader.classList.remove('hidden')
    inventoryError.classList.add('hidden')
    const plants = await Fetchplant()
    renderplants(plants)
    Updatekpis(plants)
    Crud(plants)
    initFilters(plants)
}
catch(err){
    inventoryError.textContent = "Unable to load plants. Please try again."
    inventoryError.classList.remove('hidden')
    console.error(err)
}
finally{
    inventoryLoader.classList.add('hidden')
}
displayWeather("Safi")
initWeather()