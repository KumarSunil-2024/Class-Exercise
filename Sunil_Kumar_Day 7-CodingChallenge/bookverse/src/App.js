import logo from './logo.svg';
import './App.css';
import BookCard from './components/BookCard';
import BookList from './components/BookList';

function App() {
  return (
<div style={{ width: "800px", margin: "auto" }}>
      <h1>📖 BookVerse</h1>
      <BookList />
    </div>
  );
}

export default App;
