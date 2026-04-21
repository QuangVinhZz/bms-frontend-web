// src/services/bookService.js
import { BASE_URL, handleResponse } from './apiConfig';

export const bookService = {
    getAllBooks: async () => {
        const response = await fetch(BASE_URL);
        return await handleResponse(response);
    },

    getBookById: async (id) => {
        const response = await fetch(`${BASE_URL}/${id}`);
        return await handleResponse(response);
    },

    createBook: async (bookData) => {
        const response = await fetch(BASE_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookData),
        });
        return await handleResponse(response);
    },

    updateBook: async (id, bookData) => {
        const response = await fetch(`${BASE_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookData),
        });
        return await handleResponse(response);
    },

    deleteBook: async (id) => {
        const response = await fetch(`${BASE_URL}/${id}`, {
            method: 'DELETE',
        });
        return await handleResponse(response);
    }
};