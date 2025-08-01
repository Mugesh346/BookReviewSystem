import React, { useState } from 'react';
import { addBook } from '../api';
import { useNavigate } from 'react-router-dom';
import '../styles/addbook.css'
import backButton from '../assets/back.png'

const AddBookForm = () => {
  // Maintain state for title,author,description
  const [title, setTitle] = useState(''); 
  const [author, setAuthor] = useState(''); 
  const [description, setDescription] = useState(''); 
  const [error, setError] = useState(null); 

  const navigate = useNavigate();
  
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const newBook = { title, author, description };

    try {
      const response = await addBook(newBook)
      // Clear the form after adding the book
      setTitle('');
      setAuthor('');
      setDescription('');
    } catch (err) {
      console.error('Error adding book:', err);
      setError('Failed to add book'); // Show error message if something goes wrong
    }
  };

  return (
    <>
      <button className='back' onClick={() => navigate(-1)}>
        <img src={backButton} alt="Back Button" />
      </button>
      <div className="addBookForm">
        <h2>Add a New Book</h2>
       
        <form className='addForm' onSubmit={handleSubmit}>
          <div>
            <label>Title:</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div>
            <label>Author:</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
            />
          </div>
          <div>
            <label>Description:</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
          <button type="submit">
            Add Book
          </button>
        </form>
      </div>
    </>
  );
};

export default AddBookForm;
