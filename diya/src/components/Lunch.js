import React, { useEffect, useState } from 'react';
import '../styles/LunchPage.css';

function LunchPage() {
    const [lunchRecipes, setLunchRecipes] = useState([]);

    useEffect(() => {
        fetchLunchRecipes();
    }, []);

    const fetchLunchRecipes = async () => {
        try {
            const response = await fetch(
                'https://api.spoonacular.com/recipes/complexSearch?type=lunch&number=&a30piKey=9dbf7f00d54a4cf4a0567989e32485ca'

            );
            const data = await response.json();
            console.log("Lunch Recipes API Response:", data);

            if (data.results && Array.isArray(data.results)) {
                const enrichedRecipes = data.results.map(recipe => ({
                    ...recipe,
                    rating: Math.round((Math.random() * 4 + 1) * 10) / 10,
                    readyInMinutes: recipe.readyInMinutes || Math.round(Math.random() * 60)
                }));
                setLunchRecipes(enrichedRecipes);
            } else {
                console.error("No lunch recipes available:", data);
                setLunchRecipes([]);
            }
        } catch (error) {
            console.error("Error fetching lunch recipes:", error);
            setLunchRecipes([]);
        }
    };

    return (
        <div className="lunch-page-container">
            <h1>Lunch Recipes</h1>
            <div className="lunch-recipes-grid">
                {lunchRecipes.length > 0 ? (
                    lunchRecipes.map((recipe) => (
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
                    <p>No lunch recipes available.</p>
                )}
            </div>
        </div>
    );
}

export default LunchPage;
