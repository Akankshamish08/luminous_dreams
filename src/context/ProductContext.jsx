import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  fetchAllProducts, 
  createProduct, 
  updateProduct, 
  deleteProduct,
  seedProductsToFirestore 
} from '../firebase/productService';
import toast from 'react-hot-toast';
import { useGlobalLoader } from './LoadingContext';

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { startLoading, stopLoading } = useGlobalLoader();

  const loadProducts = async () => {
    setLoading(true);
    startLoading('Loading collection...');
    try {
      const data = await fetchAllProducts();
      setProducts(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch products');
    } finally {
      setLoading(false);
      stopLoading();
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const addProduct = async (productData) => {
    startLoading('Adding product...');
    try {
      const created = await createProduct(productData);
      setProducts(prev => [created, ...prev]);
      toast.success('Product created successfully');
      return created;
    } catch (err) {
      toast.error('Failed to create product');
      throw err;
    } finally {
      stopLoading();
    }
  };

  const editProduct = async (id, updatedFields) => {
    startLoading('Saving changes...');
    try {
      const updated = await updateProduct(id, updatedFields);
      setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updated } : p));
      toast.success('Product updated successfully');
      return updated;
    } catch (err) {
      toast.error('Failed to update product');
      throw err;
    } finally {
      stopLoading();
    }
  };

  const removeProduct = async (id) => {
    startLoading('Removing product...');
    try {
      await deleteProduct(id);
      setProducts(prev => prev.filter(p => p.id !== id));
      toast.success('Product removed successfully');
      return true;
    } catch (err) {
      toast.error('Failed to delete product');
      throw err;
    } finally {
      stopLoading();
    }
  };

  const getProductById = (id) => {
    return products.find(p => p.id === id) || null;
  };

  const bestSellers = products.filter(p => p.isBestSeller);
  const featuredProducts = products.filter(p => p.isFeatured);
  const newArrivals = products.filter(p => p.isNewArrival);
  const candles = products.filter(p => p.category === 'candles');
  const handbags = products.filter(p => p.category === 'handbags');

  return (
    <ProductContext.Provider value={{
      products,
      loading,
      error,
      bestSellers,
      featuredProducts,
      newArrivals,
      candles,
      handbags,
      loadProducts,
      addProduct,
      editProduct,
      removeProduct,
      getProductById
    }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

