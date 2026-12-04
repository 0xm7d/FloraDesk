import { Fetchplant } from "./api.js";
import { renderplants } from "./ui.js";
import { Updatekpis } from "./dashboard.js";
import { Crud } from "./crud.js";
import { initFilters } from "./filters.js";
import { displayWeather,initWeather } from "./weather.js"
const plants = await Fetchplant()
renderplants(plants)
Updatekpis(plants)
Crud(plants)
initFilters(plants)
displayWeather("Safi")
initWeather()