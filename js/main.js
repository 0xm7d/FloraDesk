import { Fetchplant } from "./api.js";
import { renderplants } from "./ui.js";
import { Updatekpis } from "./dashboard.js";
const plants = await Fetchplant()
renderplants(plants)
Updatekpis(plants)
