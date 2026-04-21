// src/services/categoryService.js
import { BASE_URL, handleResponse } from './apiConfig'; // Tái sử dụng apiConfig

// Giả định backend có endpoint: GET /api/categories
// Đổi lại URL thực tế nếu endpoint của bạn khác.
const CATEGORY_API_URL = 'http://localhost/api/v1/products/categories';

export const categoryService = {
    getAllCategories: async () => {
        const response = await fetch(CATEGORY_API_URL);
        return await handleResponse(response);
    }
};