import { useNavigate } from "react-router-dom";
import "./HomePage.css"

function HomePage()
{

  const navigate = useNavigate();
  const handleClick = ()=>{
    navigate("/recipes");
  }
  return(
    <div className="Home">
      <h1><b>D</b>iscover. <b>C</b>ook. <b>E</b>njoy.</h1>
   
      <p>From quick snacks to traditional meals, Recipe Finder helps you explore 
  cooking like never before — simple, fast, and flavorful!</p>

  <button onClick={handleClick}> Find Recipes</button>

    </div>

  
  )
}

export default HomePage;