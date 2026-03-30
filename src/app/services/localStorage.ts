// LocalStorage Service - Simula um banco de dados
export const DB_KEYS = {
  USERS: 'drip_store_users',
  CATEGORIES: 'drip_store_categories',
  PRODUCTS: 'drip_store_products',
  PRODUCT_IMAGES: 'drip_store_product_images',
  PRODUCT_OPTIONS: 'drip_store_product_options',
  PRODUCT_CATEGORIES: 'drip_store_product_categories',
  AUTH_TOKEN: 'drip_store_auth_token',
  CURRENT_USER: 'drip_store_current_user',
  CART: 'drip_store_cart'
};

// Tipos das tabelas do banco
export interface User {
  id: number;
  firstname: string;
  surname: string;
  email: string;
  password: string;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  use_in_menu: boolean;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: number;
  enabled: boolean;
  name: string;
  slug: string;
  use_in_menu: boolean;
  stock: number;
  description: string;
  price: number;
  price_with_discount: number;
  created_at: string;
  updated_at: string;
}

export interface ProductImage {
  id: number;
  product_id: number;
  enabled: boolean;
  path: string;
  created_at: string;
  updated_at: string;
}

export interface ProductOption {
  id: number;
  product_id: number;
  title: string;
  shape: 'square' | 'circle';
  radius: number;
  type: 'text' | 'color';
  values: string;
  created_at: string;
  updated_at: string;
}

export interface ProductCategory {
  product_id: number;
  category_id: number;
}

class LocalStorageService {
  // Inicializar dados mockados no primeiro acesso
  initialize() {
    console.log('🔄 Inicializando localStorage...');
    
    if (!this.get(DB_KEYS.USERS) || this.get(DB_KEYS.USERS).length === 0) {
      console.log('✅ Criando usuários iniciais...');
      this.initializeUsers();
    } else {
      console.log('✅ Usuários já existem:', this.get(DB_KEYS.USERS));
    }
    
    if (!this.get(DB_KEYS.CATEGORIES) || this.get(DB_KEYS.CATEGORIES).length === 0) {
      this.initializeCategories();
    }
    if (!this.get(DB_KEYS.PRODUCTS) || this.get(DB_KEYS.PRODUCTS).length === 0) {
      this.initializeProducts();
    }
    if (!this.get(DB_KEYS.PRODUCT_IMAGES) || this.get(DB_KEYS.PRODUCT_IMAGES).length === 0) {
      this.initializeProductImages();
    }
    if (!this.get(DB_KEYS.PRODUCT_OPTIONS) || this.get(DB_KEYS.PRODUCT_OPTIONS).length === 0) {
      this.initializeProductOptions();
    }
    if (!this.get(DB_KEYS.PRODUCT_CATEGORIES) || this.get(DB_KEYS.PRODUCT_CATEGORIES).length === 0) {
      this.initializeProductCategories();
    }
    
    console.log('✅ LocalStorage inicializado!');
  }

  // Métodos genéricos de CRUD
  get<T>(key: string): T[] {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  }

  set<T>(key: string, data: T[]): void {
    localStorage.setItem(key, JSON.stringify(data));
  }

  getById<T extends { id: number }>(key: string, id: number): T | null {
    const items = this.get<T>(key);
    return items.find(item => item.id === id) || null;
  }

  create<T extends { id: number }>(key: string, item: Omit<T, 'id' | 'created_at' | 'updated_at'>): T {
    const items = this.get<T>(key);
    const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
    const now = new Date().toISOString();
    
    const newItem = {
      ...item,
      id: newId,
      created_at: now,
      updated_at: now
    } as T;

    items.push(newItem);
    this.set(key, items);
    return newItem;
  }

  update<T extends { id: number }>(key: string, id: number, updates: Partial<T>): T | null {
    const items = this.get<T>(key);
    const index = items.findIndex(item => item.id === id);
    
    if (index === -1) return null;

    items[index] = {
      ...items[index],
      ...updates,
      updated_at: new Date().toISOString()
    };

    this.set(key, items);
    return items[index];
  }

  delete<T extends { id: number }>(key: string, id: number): boolean {
    const items = this.get<T>(key);
    const filteredItems = items.filter(item => item.id !== id);
    
    if (filteredItems.length === items.length) return false;

    this.set(key, filteredItems);
    return true;
  }

  // Inicializar dados mockados
  private initializeUsers() {
    const users: User[] = [
      {
        id: 1,
        firstname: 'Admin',
        surname: 'Drip Store',
        email: 'admin@dripstore.com',
        password: 'admin123', // Em produção, use hash!
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];
    this.set(DB_KEYS.USERS, users);
  }

  private initializeCategories() {
    const categories: Category[] = [
      { id: 1, name: 'Camisetas', slug: 'camisetas', use_in_menu: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
      { id: 2, name: 'Calças', slug: 'calcas', use_in_menu: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
      { id: 3, name: 'Bonés', slug: 'bones', use_in_menu: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
      { id: 4, name: 'Headphones', slug: 'headphones', use_in_menu: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
      { id: 5, name: 'Tênis', slug: 'tenis', use_in_menu: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() }
    ];
    this.set(DB_KEYS.CATEGORIES, categories);
  }

  private initializeProducts() {
    const products: Product[] = [
      {
        id: 1,
        enabled: true,
        name: 'K-Swiss V8 - Masculino',
        slug: 'k-swiss-v8-masculino',
        use_in_menu: false,
        stock: 50,
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.',
        price: 200,
        price_with_discount: 100,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 2,
        enabled: true,
        name: 'Nike Air Max - Feminino',
        slug: 'nike-air-max-feminino',
        use_in_menu: false,
        stock: 30,
        description: 'Tênis Nike Air Max com design moderno e confortável para o dia a dia.',
        price: 350,
        price_with_discount: 280,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 3,
        enabled: true,
        name: 'Adidas Ultraboost - Unisex',
        slug: 'adidas-ultraboost-unisex',
        use_in_menu: false,
        stock: 25,
        description: 'Tênis de corrida com tecnologia Boost para máximo conforto.',
        price: 450,
        price_with_discount: 380,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 4,
        enabled: true,
        name: 'Puma RS-X - Masculino',
        slug: 'puma-rs-x-masculino',
        use_in_menu: false,
        stock: 40,
        description: 'Design retro com tecnologia moderna para conforto o dia todo.',
        price: 280,
        price_with_discount: 220,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 5,
        enabled: true,
        name: 'New Balance 574 - Unisex',
        slug: 'new-balance-574-unisex',
        use_in_menu: false,
        stock: 35,
        description: 'Clássico atemporal com conforto incomparável.',
        price: 320,
        price_with_discount: 250,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 6,
        enabled: true,
        name: 'Vans Old Skool - Unisex',
        slug: 'vans-old-skool-unisex',
        use_in_menu: false,
        stock: 45,
        description: 'Ícone do skate com estilo streetwear.',
        price: 250,
        price_with_discount: 200,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 7,
        enabled: true,
        name: 'Converse Chuck Taylor - Unisex',
        slug: 'converse-chuck-taylor-unisex',
        use_in_menu: false,
        stock: 50,
        description: 'O clássico que nunca sai de moda.',
        price: 180,
        price_with_discount: 150,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: 8,
        enabled: true,
        name: 'Reebok Classic Leather - Masculino',
        slug: 'reebok-classic-leather-masculino',
        use_in_menu: false,
        stock: 30,
        description: 'Design minimalista com máximo conforto.',
        price: 290,
        price_with_discount: 230,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];
    this.set(DB_KEYS.PRODUCTS, products);
  }

  private initializeProductImages() {
    const images: ProductImage[] = [
      { id: 1, product_id: 1, enabled: true, path: 'figma:asset/d1e506e976538fe8199c3c89ffbf1fba3b2d13df.png', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
      { id: 2, product_id: 2, enabled: true, path: 'figma:asset/5af00728f3ee9f922ca6db67e7c86b452a02b00b.png', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
      { id: 3, product_id: 3, enabled: true, path: 'figma:asset/5692e87edc33d0c41fa50ca4e0fbb3f4f67b1ed1.png', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
      { id: 4, product_id: 4, enabled: true, path: 'figma:asset/5d2da3f8bc38fd2cf83ee27b0c1906f74e91f2ee.png', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
      { id: 5, product_id: 5, enabled: true, path: 'figma:asset/23c7a1f6bba9fa1ebafcfa8d2806b75bab6695ca.png', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
      { id: 6, product_id: 6, enabled: true, path: 'figma:asset/09a2cb42cdcc12e1a55cfa64119f4eaad7d5e6f3.png', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
      { id: 7, product_id: 7, enabled: true, path: 'figma:asset/c9c7dda23d7b74ecc2e7a06a76d9feb6a7b09145.png', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
      { id: 8, product_id: 8, enabled: true, path: 'figma:asset/1c94bde5a1c1fd0ec7a577d9e2ba9f1f5c9cbf63.png', created_at: new Date().toISOString(), updated_at: new Date().toISOString() }
    ];
    this.set(DB_KEYS.PRODUCT_IMAGES, images);
  }

  private initializeProductOptions() {
    const options: ProductOption[] = [
      { id: 1, product_id: 1, title: 'Tamanho', shape: 'square', radius: 4, type: 'text', values: '39,40,41,42,43', created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
      { id: 2, product_id: 1, title: 'Cor', shape: 'circle', radius: 31, type: 'color', values: '#6FEEFF,#FF6969,#5E5E5E,#6D70B7', created_at: new Date().toISOString(), updated_at: new Date().toISOString() }
    ];
    this.set(DB_KEYS.PRODUCT_OPTIONS, options);
  }

  private initializeProductCategories() {
    const productCategories: ProductCategory[] = [
      { product_id: 1, category_id: 5 },
      { product_id: 2, category_id: 5 },
      { product_id: 3, category_id: 5 },
      { product_id: 4, category_id: 5 },
      { product_id: 5, category_id: 5 },
      { product_id: 6, category_id: 5 },
      { product_id: 7, category_id: 5 },
      { product_id: 8, category_id: 5 }
    ];
    this.set(DB_KEYS.PRODUCT_CATEGORIES, productCategories);
  }

  // Métodos específicos para Product Categories (tabela de relacionamento)
  getProductCategories(productId: number): number[] {
    const items = this.get<ProductCategory>(DB_KEYS.PRODUCT_CATEGORIES);
    return items
      .filter(pc => pc.product_id === productId)
      .map(pc => pc.category_id);
  }

  getCategoryProducts(categoryId: number): number[] {
    const items = this.get<ProductCategory>(DB_KEYS.PRODUCT_CATEGORIES);
    return items
      .filter(pc => pc.category_id === categoryId)
      .map(pc => pc.product_id);
  }

  addProductCategory(productId: number, categoryId: number): void {
    const items = this.get<ProductCategory>(DB_KEYS.PRODUCT_CATEGORIES);
    const exists = items.some(pc => pc.product_id === productId && pc.category_id === categoryId);
    
    if (!exists) {
      items.push({ product_id: productId, category_id: categoryId });
      this.set(DB_KEYS.PRODUCT_CATEGORIES, items);
    }
  }

  removeProductCategory(productId: number, categoryId: number): void {
    const items = this.get<ProductCategory>(DB_KEYS.PRODUCT_CATEGORIES);
    const filtered = items.filter(pc => !(pc.product_id === productId && pc.category_id === categoryId));
    this.set(DB_KEYS.PRODUCT_CATEGORIES, filtered);
  }

  // Métodos para Product Images
  getProductImages(productId: number): ProductImage[] {
    const items = this.get<ProductImage>(DB_KEYS.PRODUCT_IMAGES);
    return items.filter(img => img.product_id === productId);
  }

  // Métodos para Product Options
  getProductOptions(productId: number): ProductOption[] {
    const items = this.get<ProductOption>(DB_KEYS.PRODUCT_OPTIONS);
    return items.filter(opt => opt.product_id === productId);
  }
}

export const localStorageService = new LocalStorageService();

// Inicializar ao carregar o módulo
localStorageService.initialize();