import React from 'react';
import RecipeCategories from '../components/RecipeCategories';
import Signup from '../components/SignInSignUp';
import '../styles/Home.css';
import Footer from '../components/Footer';

function Home() {
  return (
    <div className="home-container">
      <header className="home-header">
        <h1>Welcome to One Spoon!</h1>
        <p>Your one-stop destination for delicious recipes.</p>
      </header>
      
      <section className="home-categories">
        <RecipeCategories />
      </section>

      <section className="home-signup">
        <Signup /> 
      </section>

      <br>
      </br>
      <br>
      </br>
     
      <Footer />
    </div>
  );
}
  export default Home;