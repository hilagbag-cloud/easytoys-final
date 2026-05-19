import { Product } from '../types';
import { supabase } from './supabase';

export const mockProducts: Product[] = [];

export async function getProducts(): Promise<Product[]> {
  try {
    const { data, error } = await supabase.from('products').select('*');
    if (error) throw error;
    
    if (data) {
      // Map database snake_case to camelCase
      return data.map((item: any) => ({
        id: item.id,
        name: item.name,
        description: item.description,
        price: item.price,
        originalPrice: item.original_price,
        image: item.image,
        category: item.category,
        isNew: item.is_new,
        rating: item.rating,
        reviewCount: item.review_count
      }));
    }
  } catch (error) {
    console.error('Error fetching products from Supabase', error);
  }
  return [];
}

