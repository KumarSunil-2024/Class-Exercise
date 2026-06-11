import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";                    
import AddBookForm from "./components/AddBookForm"; 
import BookStore from "../src/flux/BookStore";    
function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link><br/>
        <Link to="/add">Add Book</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home store={BookStore} />} />
        <Route path="/add" element={<AddBookForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;