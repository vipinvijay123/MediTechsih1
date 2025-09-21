import { supabase } from './supabase';

export interface Medicine {
  id: string;
  name: string;
  description?: string;
  quantity: number;
  price: number;
  created_at?: string;
  updated_at?: string;
}

class MedicineService {
  // Get all medicines
  async getMedicines(): Promise<Medicine[]> {
    try {
      const { data, error } = await supabase
        .from('medicine_inventory')
        .select('*')
        .order('name', { ascending: true });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching medicines:', error);
      return [];
    }
  }

  // Add new medicine
  async addMedicine(medicine: Omit<Medicine, 'id' | 'created_at' | 'updated_at'>): Promise<Medicine | null> {
    try {
      const { data, error } = await supabase
        .from('medicine_inventory')
        .insert([medicine])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error adding medicine:', error);
      return null;
    }
  }

  // Update medicine
  async updateMedicine(id: string, updates: Partial<Omit<Medicine, 'id' | 'created_at' | 'updated_at'>>): Promise<void> {
    try {
      const { error } = await supabase
        .from('medicine_inventory')
        .update(updates)
        .eq('id', id);

      if (error) throw error;
    } catch (error) {
      console.error('Error updating medicine:', error);
      throw error;
    }
  }

  // Delete medicine
  async deleteMedicine(id: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('medicine_inventory')
        .delete()
        .eq('id', id);

      if (error) throw error;
    } catch (error) {
      console.error('Error deleting medicine:', error);
      throw error;
    }
  }
}

export const medicineService = new MedicineService();
