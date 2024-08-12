import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/RecipeCategories.css'; 

function RecipeCategories() {
    const [popularRecipes, setPopularRecipes] = useState([]);

    useEffect(() => {
        fetchPopularRecipes();
    }, []);

    const fetchPopularRecipes = async () => {
        try {
            const response = await fetch(
                'https://api.spoonacular.com/recipes/complexSearch?apiKey=9dbf7f00d54a4cf4a0567989e32485ca&sort=popularity&number=12'
            );
            const data = await response.json();
            console.log("API Response:", data);
            
            if (data.results && Array.isArray(data.results) && data.results.length > 0) {
                setPopularRecipes(data.results);
            } else {
                console.error("Unexpected data structure or empty results:", data);
                setPopularRecipes([]);
            }
        } catch (error) {
            console.error("Error fetching popular recipes:", error);
            setPopularRecipes([]);
        }
    };

    const categories = [
        { name: 'Breakfast', path: '/categories/breakfast' },
        { name: 'Lunch', path: '/categories/lunch' },
        { name: 'Dinner', path: '/categories/dinner' },
        { name: 'Snacks', path: '/categories/snacks' },
        { name: 'Desserts', path: '/categories/desserts' },
        { name: 'Vegan', path: '/categories/vegan' },
    ];

    return (
        <div className="recipe-categories-container">
            <div className="recipe-categories-bg">
                <h1>Recipe Categories</h1>
                <p>Explore various categories of recipes to find your next meal.</p>
                <ul>
                    {categories.length > 0 ? (
                        categories.map((category, index) => (
                            <li key={index}>
                                <Link to={category.path}>{category.name}</Link>
                            </li>
                        ))
                    ) : (
                        <p>No categories available.</p>
                    )}
                </ul>
            </div>
            
            <div className="popular-recipes-section">
                <h2>Popular Recipes</h2>
                <div className="popular-recipes">
                    {popularRecipes.length > 0 ? (
                        popularRecipes.map((recipe) => (
                            <div key={recipe.id} className="recipe-item">
                                <img src={recipe.image} alt={recipe.title} />
                                <p>{recipe.title}</p>
                            </div>
                        ))
                    ) : (
                        <p>No popular recipes available.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default RecipeCategories;
