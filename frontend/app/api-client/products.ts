import { apiClient } from './client';
import type { AdjustStockInput, CreateProductInput, Product, UpdateProductInput } from './types';

/** Product API calls used by the /products page. */
export const productsApi = {
  list: (search?: string) => {
    const query = search ? `?search=${encodeURIComponent(search)}` : '';
    return apiClient.get<Product[]>(`/api/products${query}`);
  },
  create: (input: CreateProductInput) => apiClient.post<Product>('/api/products', input),
  update: (id: number, input: UpdateProductInput) =>
    apiClient.patch<Product>(`/api/products/${id}`, input),
  remove: (id: number) => apiClient.delete(`/api/products/${id}`),
  adjustStock: (id: number, input: AdjustStockInput) =>
    apiClient.post<Product>(`/api/products/${id}/adjust-stock`, input),
};
