import { useState, useCallback } from 'react';
import { localStorageService, DB_KEYS, Product, ProductImage, ProductOption } from '../services/localStorage';
import { ApiResponse, HTTP_STATUS, createResponse } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

export interface ProductWithDetails extends Product {
  images: ProductImage[];
  options: ProductOption[];
  categories: number[];
}

export function useProducts() {
  const { token } = useAuth();
  const [loading, setLoading] = useState(false);

  // GET - Listar todos os produtos
  const getProducts = useCallback(async (filters?: {
    categoryId?: number;
    enabled?: boolean;
  }): Promise<ApiResponse<ProductWithDetails[]>> => {
    setLoading(true);
    try {
      let products = localStorageService.get<Product>(DB_KEYS.PRODUCTS);

      // Aplicar filtros
      if (filters?.enabled !== undefined) {
        products = products.filter(p => p.enabled === filters.enabled);
      }

      if (filters?.categoryId) {
        const categoryProducts = localStorageService.getCategoryProducts(filters.categoryId);
        products = products.filter(p => categoryProducts.includes(p.id));
      }

      // Adicionar imagens, opções e categorias
      const productsWithDetails: ProductWithDetails[] = products.map(product => ({
        ...product,
        images: localStorageService.getProductImages(product.id),
        options: localStorageService.getProductOptions(product.id),
        categories: localStorageService.getProductCategories(product.id)
      }));

      return createResponse(
        HTTP_STATUS.OK,
        'Produtos obtidos com sucesso',
        productsWithDetails
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // GET - Obter produto por ID
  const getProductById = useCallback(async (id: number): Promise<ApiResponse<ProductWithDetails>> => {
    setLoading(true);
    try {
      const product = localStorageService.getById<Product>(DB_KEYS.PRODUCTS, id);

      if (!product) {
        return createResponse(HTTP_STATUS.NOT_FOUND, 'Produto não encontrado');
      }

      const productWithDetails: ProductWithDetails = {
        ...product,
        images: localStorageService.getProductImages(product.id),
        options: localStorageService.getProductOptions(product.id),
        categories: localStorageService.getProductCategories(product.id)
      };

      return createResponse(
        HTTP_STATUS.OK,
        'Produto obtido com sucesso',
        productWithDetails
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // GET - Obter produto por slug
  const getProductBySlug = useCallback(async (slug: string): Promise<ApiResponse<ProductWithDetails>> => {
    setLoading(true);
    try {
      const products = localStorageService.get<Product>(DB_KEYS.PRODUCTS);
      const product = products.find(p => p.slug === slug);

      if (!product) {
        return createResponse(HTTP_STATUS.NOT_FOUND, 'Produto não encontrado');
      }

      const productWithDetails: ProductWithDetails = {
        ...product,
        images: localStorageService.getProductImages(product.id),
        options: localStorageService.getProductOptions(product.id),
        categories: localStorageService.getProductCategories(product.id)
      };

      return createResponse(
        HTTP_STATUS.OK,
        'Produto obtido com sucesso',
        productWithDetails
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // POST - Criar produto
  const createProduct = useCallback(async (
    productData: Omit<Product, 'id' | 'created_at' | 'updated_at'>,
    images?: Omit<ProductImage, 'id' | 'product_id' | 'created_at' | 'updated_at'>[],
    options?: Omit<ProductOption, 'id' | 'product_id' | 'created_at' | 'updated_at'>[],
    categoryIds?: number[]
  ): Promise<ApiResponse<ProductWithDetails>> => {
    if (!token) {
      return createResponse(HTTP_STATUS.UNAUTHORIZED, 'Token de autenticação necessário');
    }

    if (!productData.name || !productData.slug) {
      return createResponse(HTTP_STATUS.BAD_REQUEST, 'Nome e slug são obrigatórios');
    }

    setLoading(true);
    try {
      // Verificar se slug já existe
      const products = localStorageService.get<Product>(DB_KEYS.PRODUCTS);
      const slugExists = products.some(p => p.slug === productData.slug);

      if (slugExists) {
        return createResponse(HTTP_STATUS.BAD_REQUEST, 'Slug já existe');
      }

      // Criar produto
      const newProduct = localStorageService.create<Product>(DB_KEYS.PRODUCTS, productData);

      // Adicionar imagens
      const productImages: ProductImage[] = [];
      if (images) {
        images.forEach(img => {
          const newImage = localStorageService.create<ProductImage>(DB_KEYS.PRODUCT_IMAGES, {
            ...img,
            product_id: newProduct.id
          });
          productImages.push(newImage);
        });
      }

      // Adicionar opções
      const productOptions: ProductOption[] = [];
      if (options) {
        options.forEach(opt => {
          const newOption = localStorageService.create<ProductOption>(DB_KEYS.PRODUCT_OPTIONS, {
            ...opt,
            product_id: newProduct.id
          });
          productOptions.push(newOption);
        });
      }

      // Adicionar categorias
      if (categoryIds) {
        categoryIds.forEach(categoryId => {
          localStorageService.addProductCategory(newProduct.id, categoryId);
        });
      }

      const productWithDetails: ProductWithDetails = {
        ...newProduct,
        images: productImages,
        options: productOptions,
        categories: categoryIds || []
      };

      return createResponse(
        HTTP_STATUS.CREATED,
        'Produto criado com sucesso',
        productWithDetails
      );
    } finally {
      setLoading(false);
    }
  }, [token]);

  // PUT - Atualizar produto
  const updateProduct = useCallback(async (
    id: number,
    updates: Partial<Omit<Product, 'id' | 'created_at' | 'updated_at'>>
  ): Promise<ApiResponse<ProductWithDetails>> => {
    if (!token) {
      return createResponse(HTTP_STATUS.UNAUTHORIZED, 'Token de autenticação necessário');
    }

    setLoading(true);
    try {
      // Verificar se novo slug já existe
      if (updates.slug) {
        const products = localStorageService.get<Product>(DB_KEYS.PRODUCTS);
        const slugExists = products.some(p => p.slug === updates.slug && p.id !== id);

        if (slugExists) {
          return createResponse(HTTP_STATUS.BAD_REQUEST, 'Slug já existe');
        }
      }

      const updatedProduct = localStorageService.update<Product>(DB_KEYS.PRODUCTS, id, updates);

      if (!updatedProduct) {
        return createResponse(HTTP_STATUS.NOT_FOUND, 'Produto não encontrado');
      }

      const productWithDetails: ProductWithDetails = {
        ...updatedProduct,
        images: localStorageService.getProductImages(updatedProduct.id),
        options: localStorageService.getProductOptions(updatedProduct.id),
        categories: localStorageService.getProductCategories(updatedProduct.id)
      };

      return createResponse(
        HTTP_STATUS.OK,
        'Produto atualizado com sucesso',
        productWithDetails
      );
    } finally {
      setLoading(false);
    }
  }, [token]);

  // DELETE - Deletar produto
  const deleteProduct = useCallback(async (id: number): Promise<ApiResponse> => {
    if (!token) {
      return createResponse(HTTP_STATUS.UNAUTHORIZED, 'Token de autenticação necessário');
    }

    setLoading(true);
    try {
      const deleted = localStorageService.delete(DB_KEYS.PRODUCTS, id);

      if (!deleted) {
        return createResponse(HTTP_STATUS.NOT_FOUND, 'Produto não encontrado');
      }

      // Deletar imagens relacionadas
      const images = localStorageService.getProductImages(id);
      images.forEach(img => {
        localStorageService.delete(DB_KEYS.PRODUCT_IMAGES, img.id);
      });

      // Deletar opções relacionadas
      const options = localStorageService.getProductOptions(id);
      options.forEach(opt => {
        localStorageService.delete(DB_KEYS.PRODUCT_OPTIONS, opt.id);
      });

      // Remover relacionamentos de categorias
      const categories = localStorageService.getProductCategories(id);
      categories.forEach(categoryId => {
        localStorageService.removeProductCategory(id, categoryId);
      });

      return createResponse(HTTP_STATUS.NO_CONTENT, 'Produto deletado com sucesso');
    } finally {
      setLoading(false);
    }
  }, [token]);

  return {
    loading,
    getProducts,
    getProductById,
    getProductBySlug,
    createProduct,
    updateProduct,
    deleteProduct
  };
}
