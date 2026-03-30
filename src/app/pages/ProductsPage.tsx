import { ProductCard } from '../components/ProductCard';
import { Filter } from 'lucide-react';
import { useState } from 'react';
import { useParams } from 'react-router';
import { allProducts } from '../../data/products';

export function ProductsPage() {
  const { categoria } = useParams();
  
  const [selectedFilters, setSelectedFilters] = useState({
    brands: [] as string[],
    categories: [] as string[],
    genders: [] as string[],
    condition: ''
  });

  const [sortBy, setSortBy] = useState('relevance');

  const filters = {
    brands: ["Adidas", "Nike", "Puma", "K-Swiss", "Supreme", "Levi's", "New Era", "Sony", "JBL"],
    categories: ["Esporte e lazer", "Casual", "Corrida"],
    genders: ["Masculino", "Feminino", "Unisex"],
    conditions: ["Novo", "Usado"]
  };

  const handleFilterChange = (filterType: string, value: string) => {
    if (filterType === 'condition') {
      setSelectedFilters(prev => ({
        ...prev,
        condition: prev.condition === value ? '' : value
      }));
    } else {
      setSelectedFilters(prev => {
        const currentArray = prev[filterType as keyof typeof prev] as string[];
        const newArray = currentArray.includes(value)
          ? currentArray.filter(item => item !== value)
          : [...currentArray, value];
        return { ...prev, [filterType]: newArray };
      });
    }
  };

  const filteredProducts = allProducts.filter(product => {
    // Filtro por categoria da URL
    if (categoria && product.slug !== categoria) {
      return false;
    }
    if (selectedFilters.brands.length > 0 && !selectedFilters.brands.includes(product.brand)) {
      return false;
    }
    if (selectedFilters.categories.length > 0 && !selectedFilters.categories.includes(product.type)) {
      return false;
    }
    if (selectedFilters.genders.length > 0 && !selectedFilters.genders.includes(product.gender)) {
      return false;
    }
    if (selectedFilters.condition && product.condition !== selectedFilters.condition) {
      return false;
    }
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  // Mapear nome da categoria
  const getCategoryTitle = () => {
    const categoryMap: { [key: string]: string } = {
      'tenis': 'Tênis',
      'camisetas': 'Camisetas',
      'calcas': 'Calças',
      'bones': 'Bonés',
      'headphones': 'Headphones'
    };
    return categoria ? categoryMap[categoria] || 'Produtos' : 'Produtos';
  };

  return (
    <main className="container mx-auto px-4 lg:px-8 py-12">
        <div className="mb-8">
          <p className="text-sm text-gray-500 mb-2">
            Home / {categoria ? `Categorias / ${getCategoryTitle()}` : 'Produtos'}
          </p>
          <h1 className="text-3xl font-bold text-[#474747]">{getCategoryTitle()}</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-[#474747]">Filtrar por</h2>
                <Filter className="w-5 h-5 text-gray-400" />
              </div>

              {/* Marca */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <h3 className="font-semibold text-[#474747] mb-3">Marca</h3>
                <div className="space-y-2">
                  {filters.brands.map((brand) => (
                    <label key={brand} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedFilters.brands.includes(brand)}
                        onChange={() => handleFilterChange('brands', brand)}
                        className="w-4 h-4 text-[#C92071] focus:ring-[#C92071] rounded"
                      />
                      <span className="text-sm text-gray-600">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Categoria */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <h3 className="font-semibold text-[#474747] mb-3">Categoria</h3>
                <div className="space-y-2">
                  {filters.categories.map((category) => (
                    <label key={category} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedFilters.categories.includes(category)}
                        onChange={() => handleFilterChange('categories', category)}
                        className="w-4 h-4 text-[#C92071] focus:ring-[#C92071] rounded"
                      />
                      <span className="text-sm text-gray-600">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Gênero */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <h3 className="font-semibold text-[#474747] mb-3">Gênero</h3>
                <div className="space-y-2">
                  {filters.genders.map((gender) => (
                    <label key={gender} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedFilters.genders.includes(gender)}
                        onChange={() => handleFilterChange('genders', gender)}
                        className="w-4 h-4 text-[#C92071] focus:ring-[#C92071] rounded"
                      />
                      <span className="text-sm text-gray-600">{gender}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Estado */}
              <div>
                <h3 className="font-semibold text-[#474747] mb-3">Estado</h3>
                <div className="space-y-2">
                  {filters.conditions.map((condition) => (
                    <label key={condition} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="condition"
                        checked={selectedFilters.condition === condition}
                        onChange={() => handleFilterChange('condition', condition)}
                        className="w-4 h-4 text-[#C92071] focus:ring-[#C92071]"
                      />
                      <span className="text-sm text-gray-600">{condition}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <p className="text-sm text-gray-500">
                <span className="font-semibold">{sortedProducts.length}</span> produto{sortedProducts.length !== 1 ? 's' : ''} encontrado{sortedProducts.length !== 1 ? 's' : ''}
              </p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#C92071]/20"
              >
                <option value="relevance">Mais relevantes</option>
                <option value="price-asc">Menor preço</option>
                <option value="price-desc">Maior preço</option>
                <option value="name">Nome (A-Z)</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>

            {sortedProducts.length === 0 && (
              <div className="text-center py-16">
                <p className="text-gray-500 text-lg mb-4">Nenhum produto encontrado</p>
                <p className="text-gray-400 text-sm">Tente ajustar os filtros para ver mais resultados</p>
              </div>
            )}
          </div>
        </div>
      </main>
  );
}