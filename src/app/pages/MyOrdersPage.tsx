import { Package, Truck, CheckCircle, Clock } from 'lucide-react';

export function MyOrdersPage() {
  const orders = [
    {
      id: "#2024001",
      date: "15 Jan 2024",
      status: "Entregue",
      items: 3,
      total: 450,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      id: "#2024002",
      date: "20 Jan 2024",
      status: "Em transporte",
      items: 2,
      total: 320,
      icon: Truck,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      id: "#2024003",
      date: "25 Jan 2024",
      status: "Processando",
      items: 1,
      total: 200,
      icon: Package,
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    },
    {
      id: "#2024004",
      date: "28 Jan 2024",
      status: "Pendente",
      items: 4,
      total: 680,
      icon: Clock,
      color: "text-gray-600",
      bgColor: "bg-gray-50"
    }
  ];

  return (
    <main className="container mx-auto px-4 lg:px-8 py-12">
        <div className="mb-12">
          <p className="text-sm text-gray-500 mb-2">Home / Meus Pedidos</p>
          <h1 className="text-4xl font-bold text-[#474747] mb-4">Meus Pedidos</h1>
          <p className="text-gray-600">Acompanhe todos os seus pedidos</p>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {orders.map((order) => {
            const Icon = order.icon;
            return (
              <div
                key={order.id}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={`${order.bgColor} p-3 rounded-lg`}>
                      <Icon className={`w-6 h-6 ${order.color}`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-[#1F1F1F] mb-1">Pedido {order.id}</h3>
                      <p className="text-sm text-gray-500 mb-2">{order.date}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{order.items} {order.items === 1 ? 'item' : 'itens'}</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span className="font-bold text-[#1F1F1F]">${order.total}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col md:items-end gap-3">
                    <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ${order.bgColor} ${order.color}`}>
                      {order.status}
                    </span>
                    <button className="text-[#C92071] font-semibold text-sm hover:underline">
                      Ver detalhes
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State (hidden when there are orders) */}
        {orders.length === 0 && (
          <div className="text-center py-20">
            <Package className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-[#474747] mb-2">Nenhum pedido encontrado</h3>
            <p className="text-gray-500 mb-6">Você ainda não realizou nenhum pedido</p>
            <a
              href="/produtos"
              className="inline-block bg-[#C92071] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#a01759] transition-colors"
            >
              Começar a comprar
            </a>
          </div>
        )}
      </main>
  );
}
