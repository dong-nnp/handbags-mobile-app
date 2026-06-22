import { Handbag } from '../types';

const API_BASE_URL = process.env.EXPO_PUBLIC_MOCK_API_BASE_URL;

export async function getProducts(): Promise<Handbag[]> {
  const response = await fetch(`${API_BASE_URL}`);

  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }

  return response.json();
}

export async function getProductById(id: string): Promise<Handbag> {
  const response = await fetch(`${API_BASE_URL}/${id}`);

  if (!response.ok) {
    throw new Error('Failed to fetch product detail');
  }

  return response.json();
}
