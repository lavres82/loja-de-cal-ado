import { Star, ShoppingCart, Heart, Share2 } from 'lucide-react';
import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { allProducts } from '../../data/products';
import { useCart } from '../../contexts/CartContext';
import { toast } from 'sonner';

export function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState('40');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  // Buscar o produto pelo ID
  const product = allProducts.find(p => p.id === Number(id));

  // Se o produto não for encontrado, exibir mensagem
  if (!product) {
    return (
      <main className="container mx-auto px-4 lg:px-8 py-12">
        <div className="text-center py-16">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Produto não encontrado</h1>
          <p className="text-gray-600 mb-8">O produto que você está procurando não existe.</p>
          <Link to="/produtos" className="bg-[#C92071] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#a01759] transition-colors">
            Ver todos os produtos
          </Link>
        </div>
      </main>
    );
  }

  const sizes = ['38', '39', '40', '41', '42', '43', '44'];
  // Usar a mesma imagem 3 vezes para galeria
  const images = [product.image, product.image, product.image];

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      size: (product.slug === 'tenis' || product.slug === 'calcas' || product.slug === 'camisetas') ? selectedSize : undefined,
      brand: product.brand,
      category: product.category
    }, quantity);
    
    // Toast de sucesso
    toast.success('Produto adicionado ao carrinho!', {
      description: `${quantity} ${quantity === 1 ? 'unidade' : 'unidades'} de ${product.name}`,
    });
  };

  return (
    <main className="container mx-auto px-4 lg:px-8 py-12">
        <div className="mb-8">
          <p className="text-sm text-gray-500">
            Home / Produtos / {product.category} / {product.name}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <div>
            <div className="bg-[#F9F9F9] rounded-2xl p-8 mb-4">
              <img
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {images.map((img, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`bg-[#F9F9F9] rounded-lg p-4 cursor-pointer hover:ring-2 transition-all ${
                    selectedImage === index ? 'ring-2 ring-[#C92071]' : 'ring-transparent'
                  }`}
                >
                  <img src={img} alt={`${product.name} ${index + 1}`} className="w-full h-auto object-contain" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            {product.discount && (
              <div className="inline-block bg-[#E7FF86] text-[#474747] px-4 py-1.5 rounded-full text-xs font-bold mb-4">
                {product.discount}% OFF
              </div>
            )}
            <h1 className="text-4xl font-bold text-[#1F1F1F] mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-2 mb-6">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-[#F6AA1C] text-[#F6AA1C]" />
                ))}
              </div>
              <span className="text-sm text-gray-600">(127 avaliações)</span>
            </div>

            <div className="flex items-center gap-4 mb-8">
              {product.oldPrice && (
                <span className="text-gray-400 line-through text-2xl">${product.oldPrice}</span>
              )}
              <span className="text-[#1F1F1F] font-bold text-4xl">${product.price}</span>
            </div>

            <div className="mb-8">
              <h3 className="font-bold text-[#474747] mb-3">Descrição do produto</h3>
              <p className="text-gray-600 leading-relaxed">
                {product.description || 'Produto de alta qualidade com design moderno e confortável.'}
              </p>
            </div>

            {/* Product Details */}
            <div className="mb-8 bg-[#F9F9F9] rounded-lg p-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Marca:</span>
                  <span className="ml-2 font-semibold text-[#474747]">{product.brand}</span>
                </div>
                <div>
                  <span className="text-gray-500">Categoria:</span>
                  <span className="ml-2 font-semibold text-[#474747]">{product.type}</span>
                </div>
                <div>
                  <span className="text-gray-500">Gênero:</span>
                  <span className="ml-2 font-semibold text-[#474747]">{product.gender}</span>
                </div>
                <div>
                  <span className="text-gray-500">Estado:</span>
                  <span className="ml-2 font-semibold text-[#474747]">{product.condition}</span>
                </div>
              </div>
            </div>

            {/* Size Selection - Apenas para tênis, calças e camisetas */}
            {(product.slug === 'tenis' || product.slug === 'calcas' || product.slug === 'camisetas') && (
              <div className="mb-8">
                <h3 className="font-bold text-[#474747] mb-3">
                  {product.slug === 'tenis' ? 'Tamanho' : product.slug === 'camisetas' ? 'Tamanho' : 'Tamanho'}
                </h3>
                <div className="flex gap-3 flex-wrap">
                  {product.slug === 'tenis' ? (
                    sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 rounded-lg border-2 font-semibold transition-all ${
                          selectedSize === size
                            ? 'border-[#C92071] bg-[#C92071] text-white'
                            : 'border-gray-300 text-gray-700 hover:border-[#C92071]'
                        }`}
                      >
                        {size}
                      </button>
                    ))
                  ) : product.slug === 'camisetas' ? (
                    ['P', 'M', 'G', 'GG'].map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-6 h-12 rounded-lg border-2 font-semibold transition-all ${
                          selectedSize === size
                            ? 'border-[#C92071] bg-[#C92071] text-white'
                            : 'border-gray-300 text-gray-700 hover:border-[#C92071]'
                        }`}
                      >
                        {size}
                      </button>
                    ))
                  ) : (
                    ['38', '40', '42', '44', '46'].map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 rounded-lg border-2 font-semibold transition-all ${
                          selectedSize === size
                            ? 'border-[#C92071] bg-[#C92071] text-white'
                            : 'border-gray-300 text-gray-700 hover:border-[#C92071]'
                        }`}
                      >
                        {size}
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-8">
              <h3 className="font-bold text-[#474747] mb-3">Quantidade</h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg border border-gray-300 font-bold hover:bg-gray-50"
                >
                  -
                </button>
                <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg border border-gray-300 font-bold hover:bg-gray-50"
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-6">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-[#C92071] text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-[#a01759] transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Adicionar ao Carrinho
              </button>
            </div>

            <button className="w-full border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
              <Share2 className="w-5 h-5" />
              Compartilhar
            </button>
          </div>
        </div>
      </main>
  );
}