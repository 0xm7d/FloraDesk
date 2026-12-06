export function exportCSV(plants){
    const headers = "ID,Name,Scientific Name,Category,Exposure,Quantity,Price"
    const rows = plants.map((plant) => {
        return `${plant.id},${plant.name},${plant.scientificName},${plant.category},${plant.exposition},${plant.quantity},${plant.price}`
    })
    const csvContent = headers + "\n" + rows.join("\n")
    const blob = new Blob([csvContent], {type: "text/plain"})
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'plants.csv'
    link.click()
    console.log(url)
}
export function initExport(plants){
    const export_btn = document.getElementById('export-csv-btn')
    export_btn.addEventListener('click', () => {
        exportCSV(plants)
    })
}