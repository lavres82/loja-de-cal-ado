import { useState, useCallback } from 'react';
import { localStorageService, DB_KEYS, Category } from '../services/localStorage';
import { ApiResponse, HTTP_STATUS, createResponse } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

export function useCategories() {
  const { token } = useAuth();
  const [loading, setLoading] = useState(false);

  // GET - Listar todas as categorias
  const getCategories = useCallback(async (): Promise<ApiResponse<Category[]>> => {
    setLoading(true);
    try {
      const categories = localStorageService.get<Category>(DB_KEYS.CATEGORIES);
      
      return createResponse(
        HTTP_STATUS.OK,
        'Categorias obtidas com sucesso',
        categories
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // GET - Obter categoria por ID
  const getCategoryById = useCallback(async (id: number): Promise<ApiResponse<Category>> => {
    setLoading(true);
    try {
      const category = localStorageService.getById<Category>(DB_KEYS.CATEGORIES, id);
      
      if (!category) {
        return createResponse(HTTP_STATUS.NOT_FOUND, 'Categoria não encontrada');
      }

      return createResponse(
        HTTP_STATUS.OK,
        'Categoria obtida com sucesso',
        category
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // POST - Criar categoria
  const createCategory = useCallback(async (
    name: string,
    slug: string,
    use_in_menu: boolean = true
  ): Promise<ApiResponse<Category>> => {
    if (!token) {
      return createResponse(HTTP_STATUS.UNAUTHORIZED, 'Token de autenticação necessário');
    }

    if (!name || !slug) {
      return createResponse(HTTP_STATUS.BAD_REQUEST, 'Nome e slug são obrigatórios');
    }

    setLoading(true);
    try {
      // Verificar se slug já existe
      const categories = localStorageService.get<Category>(DB_KEYS.CATEGORIES);
      const slugExists = categories.some(c => c.slug === slug);

      if (slugExists) {
        return createResponse(HTTP_STATUS.BAD_REQUEST, 'Slug já existe');
      }

      const newCategory = localStorageService.create<Category>(DB_KEYS.CATEGORIES, {
        name,
        slug,
        use_in_menu
      });

      return createResponse(
        HTTP_STATUS.CREATED,
        'Categoria criada com sucesso',
        newCategory
      );
    } finally {
      setLoading(false);
    }
  }, [token]);

  // PUT - Atualizar categoria
  const updateCategory = useCallback(async (
    id: number,
    updates: Partial<Omit<Category, 'id' | 'created_at' | 'updated_at'>>
  ): Promise<ApiResponse<Category>> => {
    if (!token) {
      return createResponse(HTTP_STATUS.UNAUTHORIZED, 'Token de autenticação necessário');
    }

    setLoading(true);
    try {
      // Verificar se novo slug já existe
      if (updates.slug) {
        const categories = localStorageService.get<Category>(DB_KEYS.CATEGORIES);
        const slugExists = categories.some(c => c.slug === updates.slug && c.id !== id);

        if (slugExists) {
          return createResponse(HTTP_STATUS.BAD_REQUEST, 'Slug já existe');
        }
      }

      const updatedCategory = localStorageService.update<Category>(DB_KEYS.CATEGORIES, id, updates);

      if (!updatedCategory) {
        return createResponse(HTTP_STATUS.NOT_FOUND, 'Categoria não encontrada');
      }

      return createResponse(
        HTTP_STATUS.OK,
        'Categoria atualizada com sucesso',
        updatedCategory
      );
    } finally {
      setLoading(false);
    }
  }, [token]);

  // DELETE - Deletar categoria
  const deleteCategory = useCallback(async (id: number): Promise<ApiResponse> => {
    if (!token) {
      return createResponse(HTTP_STATUS.UNAUTHORIZED, 'Token de autenticação necessário');
    }

    setLoading(true);
    try {
      const deleted = localStorageService.delete(DB_KEYS.CATEGORIES, id);

      if (!deleted) {
        return createResponse(HTTP_STATUS.NOT_FOUND, 'Categoria não encontrada');
      }

      return createResponse(HTTP_STATUS.NO_CONTENT, 'Categoria deletada com sucesso');
    } finally {
      setLoading(false);
    }
  }, [token]);

  return {
    loading,
    getCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
  };
}
