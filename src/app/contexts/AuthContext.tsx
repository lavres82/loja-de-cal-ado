import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { localStorageService, DB_KEYS, User } from '../services/localStorage';
import { generateToken, validateToken, decodeToken, ApiResponse, HTTP_STATUS, createResponse, isValidEmail, isValidPassword } from '../services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<ApiResponse<{ user: User; token: string }>>;
  register: (firstname: string, surname: string, email: string, password: string) => Promise<ApiResponse<{ user: User; token: string }>>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => Promise<ApiResponse<User>>;
  deleteAccount: () => Promise<ApiResponse>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // Verificar autenticação ao carregar
  useEffect(() => {
    const savedToken = localStorage.getItem(DB_KEYS.AUTH_TOKEN);
    const savedUser = localStorage.getItem(DB_KEYS.CURRENT_USER);

    if (savedToken && savedUser) {
      const validation = validateToken(savedToken);
      if (validation.valid) {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      } else {
        // Token expirado
        localStorage.removeItem(DB_KEYS.AUTH_TOKEN);
        localStorage.removeItem(DB_KEYS.CURRENT_USER);
      }
    }
  }, []);

  // Login
  const login = async (email: string, password: string): Promise<ApiResponse<{ user: User; token: string }>> => {
    // Garantir que o localStorage está inicializado
    localStorageService.initialize();
    
    // Validações
    if (!email || !password) {
      return createResponse(HTTP_STATUS.BAD_REQUEST, 'Email e senha são obrigatórios');
    }

    if (!isValidEmail(email)) {
      return createResponse(HTTP_STATUS.BAD_REQUEST, 'Email inválido');
    }

    // Buscar usuário
    const users = localStorageService.get<User>(DB_KEYS.USERS);
    
    // Debug: verificar se há usuários
    console.log('Usuários no localStorage:', users);
    
    const foundUser = users.find(u => u.email === email);

    if (!foundUser) {
      return createResponse(HTTP_STATUS.UNAUTHORIZED, 'Credenciais inválidas');
    }

    if (foundUser.password !== password) {
      return createResponse(HTTP_STATUS.UNAUTHORIZED, 'Credenciais inválidas');
    }

    // Gerar token
    const newToken = generateToken(foundUser.id, foundUser.email);

    // Salvar no estado e localStorage
    setToken(newToken);
    setUser(foundUser);
    localStorage.setItem(DB_KEYS.AUTH_TOKEN, newToken);
    localStorage.setItem(DB_KEYS.CURRENT_USER, JSON.stringify(foundUser));

    // Remover senha da resposta
    const { password: _, ...userWithoutPassword } = foundUser;

    return createResponse(
      HTTP_STATUS.OK,
      'Login realizado com sucesso',
      { user: foundUser, token: newToken }
    );
  };

  // Registro
  const register = async (
    firstname: string,
    surname: string,
    email: string,
    password: string
  ): Promise<ApiResponse<{ user: User; token: string }>> => {
    // Validações
    if (!firstname || !surname || !email || !password) {
      return createResponse(HTTP_STATUS.BAD_REQUEST, 'Todos os campos são obrigatórios');
    }

    if (!isValidEmail(email)) {
      return createResponse(HTTP_STATUS.BAD_REQUEST, 'Email inválido');
    }

    if (!isValidPassword(password)) {
      return createResponse(HTTP_STATUS.BAD_REQUEST, 'Senha deve ter pelo menos 6 caracteres');
    }

    // Verificar se email já existe
    const users = localStorageService.get<User>(DB_KEYS.USERS);
    const emailExists = users.some(u => u.email === email);

    if (emailExists) {
      return createResponse(HTTP_STATUS.BAD_REQUEST, 'Email já cadastrado');
    }

    // Criar usuário
    const newUser = localStorageService.create<User>(DB_KEYS.USERS, {
      firstname,
      surname,
      email,
      password
    });

    // Gerar token
    const newToken = generateToken(newUser.id, newUser.email);

    // Salvar no estado e localStorage
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem(DB_KEYS.AUTH_TOKEN, newToken);
    localStorage.setItem(DB_KEYS.CURRENT_USER, JSON.stringify(newUser));

    return createResponse(
      HTTP_STATUS.CREATED,
      'Usuário criado com sucesso',
      { user: newUser, token: newToken }
    );
  };

  // Logout
  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem(DB_KEYS.AUTH_TOKEN);
    localStorage.removeItem(DB_KEYS.CURRENT_USER);
  };

  // Atualizar usuário
  const updateUser = async (updates: Partial<User>): Promise<ApiResponse<User>> => {
    if (!token || !user) {
      return createResponse(HTTP_STATUS.UNAUTHORIZED, 'Usuário não autenticado');
    }

    // Validar token
    const validation = validateToken(token);
    if (!validation.valid) {
      logout();
      return createResponse(HTTP_STATUS.UNAUTHORIZED, 'Token inválido ou expirado');
    }

    // Validar email se estiver sendo atualizado
    if (updates.email && !isValidEmail(updates.email)) {
      return createResponse(HTTP_STATUS.BAD_REQUEST, 'Email inválido');
    }

    // Validar senha se estiver sendo atualizada
    if (updates.password && !isValidPassword(updates.password)) {
      return createResponse(HTTP_STATUS.BAD_REQUEST, 'Senha deve ter pelo menos 6 caracteres');
    }

    // Verificar se novo email já existe
    if (updates.email && updates.email !== user.email) {
      const users = localStorageService.get<User>(DB_KEYS.USERS);
      const emailExists = users.some(u => u.email === updates.email && u.id !== user.id);
      
      if (emailExists) {
        return createResponse(HTTP_STATUS.BAD_REQUEST, 'Email já cadastrado');
      }
    }

    // Atualizar usuário
    const updatedUser = localStorageService.update<User>(DB_KEYS.USERS, user.id, updates);

    if (!updatedUser) {
      return createResponse(HTTP_STATUS.NOT_FOUND, 'Usuário não encontrado');
    }

    // Atualizar estado
    setUser(updatedUser);
    localStorage.setItem(DB_KEYS.CURRENT_USER, JSON.stringify(updatedUser));

    // Se o email foi alterado, gerar novo token
    if (updates.email) {
      const newToken = generateToken(updatedUser.id, updatedUser.email);
      setToken(newToken);
      localStorage.setItem(DB_KEYS.AUTH_TOKEN, newToken);
    }

    return createResponse(HTTP_STATUS.OK, 'Usuário atualizado com sucesso', updatedUser);
  };

  // Deletar conta
  const deleteAccount = async (): Promise<ApiResponse> => {
    if (!token || !user) {
      return createResponse(HTTP_STATUS.UNAUTHORIZED, 'Usuário não autenticado');
    }

    // Validar token
    const validation = validateToken(token);
    if (!validation.valid) {
      logout();
      return createResponse(HTTP_STATUS.UNAUTHORIZED, 'Token inválido ou expirado');
    }

    // Deletar usuário
    const deleted = localStorageService.delete(DB_KEYS.USERS, user.id);

    if (!deleted) {
      return createResponse(HTTP_STATUS.NOT_FOUND, 'Usuário não encontrado');
    }

    // Fazer logout
    logout();

    return createResponse(HTTP_STATUS.NO_CONTENT, 'Conta deletada com sucesso');
  };

  const value: AuthContextType = {
    user,
    token,
    isAuthenticated: !!user && !!token,
    login,
    register,
    logout,
    updateUser,
    deleteAccount
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
}