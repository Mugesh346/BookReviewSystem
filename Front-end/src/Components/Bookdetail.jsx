import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBookById, deleteReview } from '../api';
import AddReviewForm from './ReviewForm';
import '../styles/bookdetail.css'
import Bookimage from '../assets/books.png'
import back from '../assets/back.png'

const BookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [error, setError] = useState(null);
  const [editingReview, setEditingReview] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null); // Success message state
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const data = await getBookById(id);
        setBook(data.books);  // Set initial book data
      } catch (err) {
        setError('Failed to load book details');
        console.error('Error:', err);
      }
    };

    fetchBook();
  }, [id]);

  // Add review to state dynamically
  const handleAddReview = (newReview) => {
    setBook((prevBook) => ({
      ...prevBook,
      reviews: [...prevBook.reviews, newReview], // Add new review to the list
    }));
    setSuccessMessage('Review added successfully!'); // Set success message
  };

  // Edit review in state dynamically
  const handleEditReview = (updatedReview) => {
    setBook((prevBook) => ({
      ...prevBook,
      reviews: prevBook.reviews.map((review) =>
        review.id === updatedReview.id ? updatedReview : review // Update the specific review
      ),
    }));
    setSuccessMessage('Review updated successfully!'); // Set success message
  };

  // Delete review from state dynamically
  const handleDeleteReview = (reviewId) => {
    setBook((prevBook) => ({
      ...prevBook,
      reviews: prevBook.reviews.filter((review) => review.id !== reviewId), // Remove review
    }));
    setSuccessMessage('Review deleted successfully!'); // Set success message
  };

  const handleEditClick = (review) => {
    setEditingReview(review); // Set the review being edited
  };

  const handleDeleteClick = async (reviewId) => {
    const response = await deleteReview(reviewId);

    if (response.error) {
      setError(response.error); // Handle error if deleting fails
    } else {
      handleDeleteReview(reviewId); // Remove the review from local state
    }
  };

  if (error) return <div>{error}</div>;
  if (!book) return <div>Loading...</div>;

  return (
    <>
      <button className='back' onClick={() => navigate(-1)}>
        <img src={back} alt="image" />
      </button>

      <div className="bookDetails">
        <div className='title'>
          <h2>{book.book.title}</h2>
          <p>Author : {book.book.author}</p>
          <p>{book.book.description}</p>
        </div>
        <img className='booksimage' src={Bookimage} alt="books" />

        {/* Display Success Message */}
        {successMessage && <div className="success-message">{successMessage}</div>}

        <h3>Reviews:</h3>
        <div className='reviews'>
          {book.reviews && book.reviews.length > 0 ? (
            book.reviews.map((review) => (
              <div key={review.id}>
                <h3>{review.reviewer_name}</h3>
                <p><strong>{review.rating} Stars</strong></p>
                <p>{review.review_text}</p>
                <button onClick={() => handleEditClick(review)}>Edit</button>
                <button onClick={() => handleDeleteClick(review.id)}>Delete</button>
              </div>
            ))
          ) : (
            <p>No reviews yet.</p>
          )}
        </div>

        {/* Pass the bookId and functions as props */}
        <AddReviewForm
          bookId={id}
          editingReview={editingReview}
          onAddReview={handleAddReview}
          onEditReview={handleEditReview}
        />
      </div>
    </>
  );
};

export default BookDetails;
