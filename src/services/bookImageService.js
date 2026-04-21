// src/services/bookImageService.js
import { BASE_URL, handleResponse } from './apiConfig';

export const bookImageService = {
    // GET /api/books/{bookId}/images
    getImagesByBookId: async (bookId) => {
        const response = await fetch(`${BASE_URL}/${bookId}/images`);
        return await handleResponse(response);
    },

    // POST /api/books/{bookId}/images
    addImageToBook: async (bookId, imageUrl) => {
        const response = await fetch(`${BASE_URL}/${bookId}/images`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ imageUrl }),
        });
        return await handleResponse(response);
    },

    // DELETE /api/books/images/{imageId}
    deleteImage: async (imageId) => {
        const response = await fetch(`${BASE_URL}/images/${imageId}`, {
            method: 'DELETE',
        });
        return await handleResponse(response);
    }
};
