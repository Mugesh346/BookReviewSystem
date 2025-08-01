import React, { useState } from 'react';
import { addReview, updateReview } from '../api'; 
import '../styles/review.css'

const AddReviewForm = ({ bookId, editingReview, onAddReview, onEditReview }) => {
  const [rating, setRating] = useState(editingReview ? editingReview.rating : 1);
  const [reviewText, setReviewText] = useState(editingReview ? editingReview.review_text : '');
  const [reviewerName, setReviewerName] = useState(editingReview ? editingReview.reviewer_name : '');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null); // Success message state

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError(null);

    const newReview = {
      book_id: bookId,
      reviewer_name: reviewerName,
      rating,
      review_text: reviewText,
    };

    let response;
    try {
      if (editingReview) {
        response = await updateReview(editingReview.id, newReview); // Edit review
        onEditReview(response); // Update in parent state
        setSuccessMessage('Review updated successfully!'); // Set success message
      } else {
        response = await addReview(newReview); // Add new review
        onAddReview(response); // Add in parent state
        setSuccessMessage('Review added successfully!'); // Set success message
      }

      setRating(1);
      setReviewText('');
      setReviewerName('');
    } catch (err) {
      setError('Failed to add/edit review');
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div className="addReviewForm">
      <h3>{editingReview ? 'Edit Review' : 'Add a Review'}:</h3>
      {error && <p className="error">{error}</p>}
      {successMessage && <p className="success">{successMessage}</p>} {/* Display success message */}
      <form className="reviewForm" onSubmit={handleSubmit}>
        <div>
          <label>Reviewer Name:</label>
          <input
            type="text"
            value={reviewerName}
            onChange={(e) => setReviewerName(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Rating (1 to 5):</label>
          <input
            type="number"
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            min="1"
            max="5"
            required
          />
        </div>
        <div>
          <label>Review Text:</label>
          <textarea
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : editingReview ? 'Update Review' : 'Submit Review'}
        </button>
      </form>
    </div>
  );
};

export default AddReviewForm;
 