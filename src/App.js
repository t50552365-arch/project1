import "./App.css";
import { Button } from "reactstrap";
import { useEffect, useReducer, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import RecipeForm from "./components/RecipeForm";
import RecipeList from "./components/RecipeList";
import RecipeModal from "./components/RecipeModal";
function App() {
  const [recipe, setRecipe] = useState([]);
  const [loader, setloader] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [modal, setModal] = useState(false);
  const [name, setName] = useState("");
  const reducer = (state, action) => {
    switch (action.type) {
      case "INCREMENT":
        return { count: state.count + 1 };
      case "DECREMENT":
        return { count: state.count - 1 };
      case "RESET":
        return { count: 0 };
    }
  };
  const initialState = {
    count: 0,
  };
  const [state, dispatch] = useReducer(reducer, initialState);
  const toggle = () => setModal(!modal);
  const addRecipe = (newRecipe) => {
    setloader(true);
    setTimeout(() => {
      setRecipe([...recipe, newRecipe]);
      setloader(false);
    }, 5000);
  };
  useEffect(() => {
    console.log("recipe is added");
  }, [recipe]);
  return (
    <>
      <p>Count:{state.count}</p>
      <Button className="mr-1" onClick={() => dispatch({ type: "INCREMENT" })}>
        Increment
      </Button>
      <Button className="mr-1" onClick={() => dispatch({ type: "DECREMENT" })}>
        Decrement
      </Button>
      <Button className="mr-1" onClick={() => dispatch({ type: "RESET" })}>
        Reset
      </Button>
      <RecipeForm addRecipe={addRecipe} loader={loader} />
      <RecipeList
        recipe={recipe}
        setSelectedRecipe={setSelectedRecipe}
        toggle={toggle}
      />
      {selectedRecipe && (
        <RecipeModal
          selectedRecipe={selectedRecipe}
          modal={modal}
          toggle={toggle}
        />
      )}
    </>
  );
}

export default App;
