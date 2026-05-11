import RecipeCard from "../components/RecipeCard";
function Recipes(){
    return(
        <div className="recipe-container">
            <h1>Recipes</h1>
            <div className="recipe-container">
                <RecipeCard
                name="Chocolate Cake"
                description="Rich dark chocolate cake"
                image="https://images.unsplash.com/photo-1578985545062-69928b1d9587"
            />

            <RecipeCard
                name="Brownies"
                description="Fudgy chocolate brownies"
                image="https://images.unsplash.com/photo-1606313564200-e75d5e30476c"
            />
            </div>
            
            </div>
    );
}
export default Recipes;