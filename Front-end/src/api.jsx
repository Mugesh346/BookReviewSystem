import axios from 'axios';

const apiUrl = 'http://localhost:5000/api'; 

// Delete a review
export const deleteReview = async (id) => {
  const response = await axios.delete(`${apiUrl}/reviews/${id}`);
  
  // Check if there's an error in the response
  if (response.status !== 200) {
    return { error: 'Failed to delete review' };
  }

  return response.data;
};


// Fetch all books
export const getBooks = async (page = 1, limit = 16) => {
  const response = await axios.get(`${apiUrl}/books?page=${page}&limit=${limit}`);
  return response.data;
};

// Fetch a single book with reviews
export const getBookById = async (id) => {
  const response = await axios.get(`${apiUrl}/books/${id}`);
  return {
    books: response.data,
  
  };
};

// Add a new book
export const addBook = async (book) => {
  const response = await axios.post(`${apiUrl}/books`, book);
  return response.data;
};

// Add a new review
export const addReview = async (review) => {
  try {
    const response = await axios.post(`${apiUrl}/reviews`, review); // Send POST request
    return response.data; // Return the API response
  } catch (err) {
    throw new Error('Failed to add review'); // Handle error
  }
};


// Update an existing review
export const updateReview = async (id, review) => {
  const response = await axios.put(`${apiUrl}/reviews/${id}`, review);
  
  if (response.status === 200) {
    return response.data;
  } else {
    return { error: 'Failed to update review' };
  }
};
