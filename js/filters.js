import { renderplants } from "./ui.js"

const searchInput = document.getElementById('search-input')
const categoryFilter = document.getElementById('category-filter')
const sortSelect = document.getElementById('sort-select')
export function searchPlants(plants, search){
    const check = search.toLowerCase().trim()
    const filter = plants.filter((plant) => {
        const name = plant.name.toLowerCase()
        const scientificName = (plant.scientificName || "").toLowerCase()
        return name.includes(check) || scientificName.includes(check)
    })
        return filter
}
export function filterPlants(plants , category){
    if (category === "all")
        return plants
    console.log("Selected category:", category)
console.log("JSON category:", plants[0]?.category)
    const result = plants.filter((plant) => plant.category === category)
    return result
}
export function sortPlants(plants , sort){
    let result = [...plants]
    if(sort === "name-asc")
        result.sort((a,b) => a.name.localeCompare(b.name))
    else if(sort === "name-desc")
        result.sort((a,b) => b.name.localeCompare(a.name))
    else if(sort === "price-asc")
        result.sort((a,b) => a.price - b.price)
    else if(sort === "price-desc")
        result.sort((a,b) => b.price - a.price)
    else if(sort === "stock-asc")
        result.sort((a,b) => a.quantity - b.quantity)
    else if(sort === "stock-desc")
        result.sort((a,b) => b.quantity - a.quantity)

    return result
}
export function applyFilters(plants){
    const search = searchInput.value.trim()
    const category = categoryFilter.value   
    const sort = sortSelect.value
    let result = [...plants]
    result = searchPlants(result , search)
    result = filterPlants(result,category)
    result = sortPlants(result , sort)
    renderplants(result)
}
export function initFilters(plants){
    searchInput.addEventListener('input',() => {
        applyFilters(plants)
    })
    categoryFilter.addEventListener('change',() => {
        applyFilters(plants)
    })
    sortSelect.addEventListener('change',() => {
        applyFilters(plants)
    })
}