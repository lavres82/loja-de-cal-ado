import { Package, Clock, CheckCircle, XCircle } from 'lucide-react';

export function OrdersPage() {
  const orders = [
    {
      id: "2024001",
      date: "15/01/2024",
      total: 299.90,
      status: "delivered",
      items: 2,
      image: "https://images.unsplash.com/photo-1686443215920-505f3921d1fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrLXN3aXNzJTIwY29sb3JmdWwlMjBzbmVha2Vyc3xlbnwxfHx8fDE3Njk2NDc2NjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: "2024002",
      date: "20/01/2024",
      total: 199.90,
      status: "shipping",
      items: 1,
      image: "https://images.unsplash.com/photo-1607968120405-211cb0518a38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXByZW1lJTIwcmVkJTIwYm94JTIwbG9nbyUyMHRzaGlydHxlbnwxfHx8fDE3Njk2NDc2NjR8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: "2024003",
      date: "25/01/2024",
      total: 399.90,
      status: "processing",
      items: 3,
      image: "https://images.unsplash.com/photo-1648924416550-12c90c8ba3f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGhlYWRwaG9uZXMlMjBzdHVkaW98ZW58MXx8fHwxNzY5NjE1ODA5fDA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'delivered':
        return {
          icon: <CheckCircle className="w-5 h-5" />,
          label: 'Entregue',
          color: 'text-green-600',
          bgColor: 'bg-green-50'
        };
      case 'shipping':
        return {
          icon: <Package className="w-5 h-5" />,
          label: 'Em transporte',
          color: 'text-blue-600',
          bgColor: 'bg-blue-50'
        };
      case 'processing':
        return {
          icon: <Clock className="w-5 h-5" />,
          label: 'Processando',
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-50'
        };
      default:
        return {
          icon: <XCircle className="w-5 h-5" />,
          label: 'Cancelado',
          color: 'text-red-600',
          bgColor: 'bg-red-50'
        };
    }
  };

  return (
    <div className="bg-[#F9F9F9] min-h-screen">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-8">
          <span>Home</span>
          <span className="mx-2">/</span>
          <span className="text-gray-900 font-medium">Meus Pedidos</span>
        </nav>

        <h1 className="text-4xl font-bold text-[#474747] mb-12">Meus Pedidos</h1>

        {/* Orders List */}
        <div className="space-y-6">
          {orders.map((order) => {
            const statusInfo = getStatusInfo(order.status);
            return (
              <div key={order.id} className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Order Image */}
                  <div className="w-full lg:w-32 h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={order.image}
                      alt={`Pedido ${order.id}`}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Order Info */}
                  <div className="flex-1">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-[#1F1F1F] mb-2">
                          Pedido #{order.id}
                        </h3>
                        <p className="text-sm text-gray-600 mb-1">
                          Data do pedido: {order.date}
                        </p>
                        <p className="text-sm text-gray-600">
                          {order.items} {order.items === 1 ? 'item' : 'itens'}
                        </p>
                      </div>
                      <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${statusInfo.bgColor} ${statusInfo.color} mt-4 lg:mt-0`}>
                        {statusInfo.icon}
                        <span className="font-semibold text-sm">{statusInfo.label}</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <p className="text-2xl font-bold text-[#C92071]">
                          R$ {order.total.toFixed(2)}
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <button className="px-6 py-2 border-2 border-[#C92071] text-[#C92071] rounded-lg font-semibold hover:bg-[#C92071] hover:text-white transition-colors">
                          Ver Detalhes
                        </button>
                        {order.status === 'delivered' && (
                          <button className="px-6 py-2 bg-[#C92071] text-white rounded-lg font-semibold hover:bg-[#a01759] transition-colors">
                            Comprar Novamente
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {orders.length === 0 && (
          <div className="bg-white rounded-lg p-12 text-center">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Nenhum pedido encontrado</h3>
            <p className="text-gray-600 mb-6">Você ainda não realizou nenhum pedido.</p>
            <a
              href="/produtos"
              className="inline-block px-8 py-3 bg-[#C92071] text-white rounded-lg font-semibold hover:bg-[#a01759] transition-colors"
            >
              Começar a Comprar
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
