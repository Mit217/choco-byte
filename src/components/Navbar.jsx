import "./style.css"
import { Link } from "react-router-dom";
function Navbar() {
    return (
        <nav>
            <h2>Choco Byte</h2>

            <div>
                <Link to="/">Home</Link>
                <Link to="/recipes">Recipes</Link>
                <Link to="/contact">Contact</Link>
            </div>
        </nav>
    );
}
export default Navbar