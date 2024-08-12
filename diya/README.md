# One Spoon Recipe App

One Spoon is a responsive web application built using React that allows users to explore a variety of recipes across different categories. The app utilizes the Spoonacular Recipe API to fetch and display recipes. Users can search for recipes, view detailed information, and filter by meal type.

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Installation](#installation)
- [Usage](#usage)
- [API Integration](#api-integration)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

## Features

- **Recipe Categories**: Browse recipes by categories like Breakfast, Lunch, Dinner, Snacks, Desserts, and Vegan.
- **Search Functionality**: Search for recipes using keywords.
- **Recipe Details**: View detailed information about each recipe, including rating, cooking time, and ingredients.
- **Responsive Design**: The app is designed to be fully responsive across different devices.
- **Popular Recipes Carousel**: A sliding carousel for displaying popular recipes with smooth transitions.
- **Customizable Recipes Display**: Users can view a set number of recipes in each category.
- **Custom UI Theme**: The app features a distinct color theme with a modern design.

## Technologies Used

- **React**: A JavaScript library for building user interfaces.
- **React Router**: For handling routing in the app.
- **Spoonacular API**: To fetch recipe data.
- **CSS**: For styling the components.
- **Vercel**: For deployment.
- **React Bootstrap**: For UI components (optional, if used).

## Installation

To run the app locally, follow these steps:

1. **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/one-spoon-recipe-app.git
    ```

2. **Navigate to the project directory:**

    ```bash
    cd one-spoon-recipe-app
    ```

3. **Install the dependencies:**

    ```bash
    npm install
    ```

4. **Add your API key:**

    - Create a `.env` file in the root directory.
    - Add your Spoonacular API key:

    ```bash
    REACT_APP_API_KEY=your_api_key_here
    ```

5. **Run the app:**

    ```bash
    npm start
    ```

6. **Access the app:**

    - Open your browser and go to `http://localhost:3000`.

## Usage

Once the app is running, you can:

- Navigate through different recipe categories using the navigation bar.
- Click on a category to view a list of recipes.
- Use the search bar to find specific recipes.
- Click on a recipe to view detailed information.
- Use the carousel on the homepage to view popular recipes.

## API Integration

The app integrates with the Spoonacular Recipe API to fetch recipe data. The API requests are made using the `fetch` method in React. The API key is stored securely in an environment variable (`.env` file).

Example API request:

```javascript
const fetchRecipes = async () => {
  const response = await fetch(
    `https://api.spoonacular.com/recipes/complexSearch?type=snack&number=5&apiKey=${process.env.REACT_APP_API_KEY}`
  );
  const data = await response.json();
  setRecipes(data.results);
};
