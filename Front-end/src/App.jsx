import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import BookList from './Components/Booklist';
import AddBookForm from './Components/AddBookForm';
import BookDetails from './Components/Bookdetail';
import BookImage from './assets/pngwing.com.png'
import './styles/App.css';

const App = () => {
  return (
    <Router>
      <div className="mainContainer">
        <div className="header">
          <a href="/" className='logob bgg'>
            <img src={BookImage} alt="Logo" />
            Book Review
          </a>
          <a href="/add-book">
            <button>Add Book</button>
          </a>
          <input type="text" placeholder="Search..." />
          <div className="logIn">
            <button>Log in</button>
            <button className="signIn">Sign in</button>
          </div>
        </div>
        <Routes>
          <Route path="/" element={<BookList />} />
           <Route path="/books/:id" element={<BookDetails />} />
           <Route path="/add-book" element={<AddBookForm />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
