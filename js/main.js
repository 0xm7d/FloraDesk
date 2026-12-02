import { Fetchplant } from "./api.js";
import { renderplants } from "./ui.js";
import { Updatekpis } from "./dashboard.js";
import { Crud } from "./crud.js";
const plants = await Fetchplant()
renderplants(plants)
Updatekpis(plants)
Crud(plants)
