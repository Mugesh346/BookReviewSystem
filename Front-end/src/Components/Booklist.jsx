import React, { useEffect, useState } from 'react';
import libraryImage from '../assets/library.jpg'
import nextButton from '../assets/right-arrow.png'
import backButton from '../assets/back.png'

import { getBooks } from '../api';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalBooks, setTotalBooks] = useState(0); 

  useEffect(() => {
    const fetchBooks = async () => {
      try {
       
        const data = await getBooks(page);
    
        setBooks(data.books);
        setTotalBooks(data.totalBooks);
      } catch (err) {
        setError('Failed to fetch books');
        console.error(err);
      }
    };
    fetchBooks();
  }, [page]);
  
 //back and previous page
  const handlePreviousPage = () => {
    if (page > 1) {
      setPage(page - 1); 
    }
  };

  const handleNextPage = () => {
    if (totalBooks > page * 16) {
      setPage(page + 1);  
    }
  };

  return (<>
<div className='library'>
  <img src={libraryImage} alt="" />
</div>
    <div className="bookList">
      {error && <p>{error}</p>}
      {books.map((book) => (
        <a href={`/books/${book.id}`} key={book.id} className="bookCard">
          <img className='imageList' src="#" alt="Image" />
          <h2>{book.title}</h2>
          <p>Author : {book.author}</p>
          <p>{book.description}</p>
        </a>
      ))} 
</div>
<div className="pagination">
        {/* Previous Button */}
        {page > 1 && (
          <button className='back' onClick={handlePreviousPage}>
            <img src={backButton} alt="image" />
            </button>  
        )}

        {/* Next Button */}
        {totalBooks > page * 16 && (
          <button className='next' onClick={handleNextPage}>
            <img src={nextButton} alt="image" />
          </button> 
        )}
      </div>
       
    </>
  );
};

export default BookList;
