// src/services/reviewService.js
import { BASE_URL, handleResponse } from './apiConfig';

export const reviewService = {
    getReviewsOfBook: async (bookId) => {
        const response = await fetch(`${BASE_URL}/${bookId}/reviews`);
        return await handleResponse(response);
    },

    addReviewToBook: async (bookId, reviewData) => {
        const response = await fetch(`${BASE_URL}/${bookId}/reviews`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(reviewData),
        });
        return await handleResponse(response);
    },

    deleteReview: async (reviewId) => {
        // Backend của bạn dùng /api/books/reviews/{reviewId} để xóa
        const response = await fetch(`${BASE_URL}/reviews/${reviewId}`, {
            method: 'DELETE',
        });
        return await handleResponse(response);
    }
};