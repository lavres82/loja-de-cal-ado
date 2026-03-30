// API Response Types
export interface ApiResponse<T = any> {
  status: number;
  message: string;
  data?: T;
}

// Códigos de status HTTP
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  NOT_FOUND: 404
} as const;

// Simula resposta de API
export function createResponse<T>(
  status: number,
  message: string,
  data?: T
): ApiResponse<T> {
  return { status, message, data };
}

// Simula delay de rede (opcional)
export function simulateNetworkDelay(ms: number = 300): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Validação de email
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validação de senha (mínimo 6 caracteres)
export function isValidPassword(password: string): boolean {
  return password.length >= 6;
}

// Gerar token JWT simulado
export function generateToken(userId: number, email: string): string {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(JSON.stringify({
    userId,
    email,
    iat: Date.now(),
    exp: Date.now() + (24 * 60 * 60 * 1000) // 24 horas
  }));
  const signature = btoa(`signature_${userId}_${email}`);
  
  return `${header}.${payload}.${signature}`;
}

// Validar token JWT simulado
export function validateToken(token: string): { valid: boolean; userId?: number; email?: string } {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return { valid: false };

    const payload = JSON.parse(atob(parts[1]));
    
    // Verificar expiração
    if (payload.exp < Date.now()) {
      return { valid: false };
    }

    return {
      valid: true,
      userId: payload.userId,
      email: payload.email
    };
  } catch {
    return { valid: false };
  }
}

// Extrair dados do token
export function decodeToken(token: string): { userId: number; email: string } | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;

    const payload = JSON.parse(atob(parts[1]));
    return { userId: payload.userId, email: payload.email };
  } catch {
    return null;
  }
}
