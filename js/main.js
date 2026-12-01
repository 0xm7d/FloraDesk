import { Fetchplant } from "./api.js";
import { renderplants } from "./ui.js";
const plants = await Fetchplant()
renderplants(plants)