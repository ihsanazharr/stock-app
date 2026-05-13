import { supabase } from './supabaseClient'

export const getProducts = async () => {
  return await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })
}

export const addProduct = async (product) => {
  return await supabase
    .from('products')
    .insert([product])
}

export const getProductById = async (id) => {
  return await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single()
}

export const updateProduct = async (id, updatedProduct) => {
  return await supabase
    .from('products')
    .update(updatedProduct)
    .eq('id', id)
}

export const deleteProduct = async (id) => {
  return await supabase
    .from('products')
    .delete()
    .eq('id', id)
}