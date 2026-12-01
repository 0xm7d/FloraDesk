import { Fetchplant } from "./api.js";
const plants = await Fetchplant()
console.log(plants.plants)