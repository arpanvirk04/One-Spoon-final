import React, { useEffect, useState } from 'react';
import '../styles/SnacksPage.css';

function Snacks() {
    const [snackRecipes, setSnackRecipes] = useState([]);

    useEffect(() => {
        fetchSnackRecipes();
    }, []);

    const fetchSnackRecipes = async () => {
        try {
            const response = await fetch(
                'https://api.spoonacular.com/recipes/complexSearch?type=snack&number=30&apiKey=c3418deeb33c420aad49d713d7b6a85f'

            );
            const data = await response.json();
            console.log("Snack Recipes API Response:", data);

            if (data.results && Array.isArray(data.results)) {
                const enrichedRecipes = data.results.map(recipe => ({
                    ...recipe,
                    rating: Math.round((Math.random() * 4 + 1) * 10) / 10, 
                    readyInMinutes: recipe.readyInMinutes || Math.round(Math.random() * 30) 
                }));
                setSnackRecipes(enrichedRecipes);
            } else {
                console.error("No snack recipes available:", data);
                setSnackRecipes([]);
            }
        } catch (error) {
            console.error("Error fetching snack recipes:", error);
            setSnackRecipes([]);
        }
    };

    return (
        <div className="snack-page-container">
            <h1>Snack Recipes</h1>
            <div className="snack-recipes-grid">
                {snackRecipes.length > 0 ? (
                    snackRecipes.map((recipe) => (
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
                    <p>No snack recipes available.</p>
                )}
            </div>
        </div>
    );
}

export default Snacks;
