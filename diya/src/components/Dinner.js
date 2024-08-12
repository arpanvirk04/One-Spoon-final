import React, { useEffect, useState } from 'react';
import '../styles/DinnerPage.css'; 

function Dinner() {
    const [dinnerRecipes, setDinnerRecipes] = useState([]);

    useEffect(() => {
        fetchDinnerRecipes();
    }, []);

    const fetchDinnerRecipes = async () => {
        try {
            const response = await fetch(
                'https://api.spoonacular.com/recipes/complexSearch?type=dinner&number=30&apiKey=9dbf7f00d54a4cf4a0567989e32485ca'

            );
            const data = await response.json();
            console.log("Dinner Recipes API Response:", data);

            if (data.results && Array.isArray(data.results)) {
                const enrichedRecipes = data.results.map(recipe => ({
                    ...recipe,
                    rating: Math.round((Math.random() * 4 + 1) * 10) / 10, 
                    readyInMinutes: recipe.readyInMinutes || Math.round(Math.random() * 90) 
                }));
                setDinnerRecipes(enrichedRecipes);
            } else {
                console.error("No dinner recipes available:", data);
                setDinnerRecipes([]);
            }
        } catch (error) {
            console.error("Error fetching dinner recipes:", error);
            setDinnerRecipes([]);
        }
    };

    return (
        <div className="dinner-page-container">
            <h1>Dinner Recipes</h1>
            <div className="dinner-recipes-grid">
                {dinnerRecipes.length > 0 ? (
                    dinnerRecipes.map((recipe) => (
                        <div key={recipe.id} className="recipe-item">
                            <img src={recipe.image} alt={recipe.title} className="recipe-image" />
                            <p>{recipe.title}</p>
                            <div className="recipe-info">
                                <span className="recipe-rating">⭐ {recipe.rating} / 5</span>
                                <span className="recipe-cook-time">⏱ {recipe.readyInMinutes} min</span>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No dinner recipes available.</p>
                )}
            </div>
        </div>
    );
}

export default Dinner;
