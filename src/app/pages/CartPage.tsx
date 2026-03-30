import { useCart } from '../../contexts/CartContext';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router';

export function CartPage() {
  const { items, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <main className="container mx-auto px-4 lg:px-8 py-12">
        <div className="text-center py-16">
          <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Seu carrinho está vazio</h1>
          <p className="text-gray-600 mb-8">Adicione produtos ao carrinho para continuar comprando.</p>
          <Link 
            to="/produtos" 
            className="inline-block bg-[#C92071] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#a01759] transition-colors"
          >
            Ver Produtos
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#474747]">Carrinho de Compras</h1>
          <p className="text-gray-600 mt-2">{items.length} {items.length === 1 ? 'item' : 'itens'} no carrinho</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {items.map((item) => (
                <div 
                  key={`${item.id}-${item.size}`} 
                  className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col sm:flex-row gap-6"
                >
                  {/* Product Image */}
                  <div className="w-32 h-32 bg-[#F9F9F9] rounded-lg flex-shrink-0 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-bold text-lg text-[#1F1F1F]">{item.name}</h3>
                        <p className="text-sm text-gray-500">{item.brand} • {item.category}</p>
                        {item.size && (
                          <p className="text-sm text-gray-600 mt-1">Tamanho: <span className="font-semibold">{item.size}</span></p>
                        )}
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id, item.size)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1, item.size)}
                          className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-lg font-semibold w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1, item.size)}
                          className="w-8 h-8 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <p className="text-2xl font-bold text-[#1F1F1F]">${(item.price * item.quantity).toFixed(2)}</p>
                        <p className="text-sm text-gray-500">${item.price.toFixed(2)} cada</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Clear Cart Button */}
            <button
              onClick={clearCart}
              className="mt-6 text-red-500 hover:text-red-700 font-semibold transition-colors flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Limpar Carrinho
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#F9F9F9] rounded-lg p-6 sticky top-6">
              <h2 className="text-xl font-bold text-[#474747] mb-6">Resumo do Pedido</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">${getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Frete</span>
                  <span className="font-semibold text-green-600">Grátis</span>
                </div>
                <div className="border-t border-gray-300 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-[#474747]">Total</span>
                    <span className="text-3xl font-bold text-[#C92071]">${getTotalPrice().toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button className="w-full bg-[#C92071] text-white py-4 rounded-lg font-bold text-lg hover:bg-[#a01759] transition-colors mb-4">
                Finalizar Compra
              </button>

              <Link 
                to="/produtos" 
                className="block w-full text-center border border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                Continuar Comprando
              </Link>

              {/* Benefits */}
              <div className="mt-6 pt-6 border-t border-gray-300">
                <h3 className="font-semibold text-[#474747] mb-3">Benefícios</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-0.5">✓</span>
                    <span>Frete grátis para todo o Brasil</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-0.5">✓</span>
                    <span>Entrega em até 7 dias úteis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-0.5">✓</span>
                    <span>Troca grátis em até 30 dias</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-0.5">✓</span>
                    <span>Parcelamento em até 10x sem juros</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
  );
}
