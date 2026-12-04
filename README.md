# FloraDesk

## About the Project

FloraDesk is a responsive web application designed to help plant nursery managers organize their inventory, monitor stock levels, and access local weather information.

This project was developed using Vanilla JavaScript as part of my Full Stack Developer training at YouCode Safi.

## Main Features

### Dashboard
- Total number of plant references.
- Total quantity of plants in stock.
- Total inventory value in MAD.
- Automatic KPI updates after inventory changes.

### Inventory Management
- Load plant data from a local JSON file.
- Add, edit and delete plants dynamically.
- Form validation using regular expressions.
- Confirmation before deleting a plant.
- Critical stock alerts when quantity is less than or equal to 5.

### Search, Filter & Sort
- Search by common or scientific name.
- Filter plants by category.
- Sort by name, price or stock quantity.
- Display an empty state when no results are found.

### Weather Monitoring
- Search weather information by city.
- Display current temperature and wind speed.
- Display expected daily precipitation.
- Dynamic plant care advice based on weather conditions.
- Loading indicators and error handling.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure |
| Tailwind CSS | Styling and responsive design |
| JavaScript ES6+ | Application logic and DOM manipulation |
| JSON | Initial plant dataset |
| Open-Meteo API | Weather information |
| Git & GitHub | Version control |
| Jira | Project planning and task management |

## Project Structure

```
FloraDesk/
├── assets/
├── css/
├── data/
│   └── plants.json
├── js/
│   ├── api.js
│   ├── crud.js
│   ├── dashboard.js
│   ├── filters.js
│   ├── main.js
│   ├── ui.js
│   ├── validation.js
│   └── weather.js
├── .gitignore
├── index.html
└── README.md
```

The JavaScript code is organized into separate modules to improve readability, maintainability and separation of responsibilities.

## Screenshots

### Dashboard

![Dashboard](assets/dashboard.png)

### Plant Inventory

![Inventory](assets/inventory.png)

## Usage

Open `index.html` using Live Server to launch the application.

## Project Management

The project was planned and organized using Jira, with user stories, tasks and subtasks to track development progress.

[Jira Board — FloraDesk](https://mohamedbriti01.atlassian.net/jira/software/projects/FLOR/boards/2?filter=&groupBy=none)
