import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';

export function SignUpPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    firstname: '',
    surname: '',
    email: '',
    password: '',
    confirmPassword: '',
    cpf: '',
    phone: '',
    address: '',
    neighborhood: '',
    city: '',
    cep: '',
    complement: '',
    acceptTerms: false,
    receiveOffers: false
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validações
    if (formData.password !== formData.confirmPassword) {
      setError('As senhas não coincidem');
      return;
    }

    if (!formData.acceptTerms) {
      setError('Você deve aceitar os termos de uso e políticas de privacidade');
      return;
    }

    setLoading(true);

    try {
      const response = await register(
        formData.firstname,
        formData.surname,
        formData.email,
        formData.password
      );
      
      if (response.status === 201) {
        // Cadastro bem-sucedido
        navigate('/');
      } else {
        // Erro no cadastro
        setError(response.message);
      }
    } catch (err) {
      setError('Erro ao criar conta. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <main className="container mx-auto px-4 lg:px-8 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <p className="text-sm text-gray-500 mb-2">Home / Criar Conta</p>
            <h1 className="text-4xl font-bold text-[#474747] mb-2">Criar Conta</h1>
            <p className="text-gray-600">Já tem uma conta? <Link to="/login" className="text-[#C92071] font-semibold hover:underline">Entre aqui.</Link></p>
          </div>

          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-lg p-8 space-y-8">
            <div>
              <h2 className="text-xl font-bold text-[#474747] mb-6">Informações Pessoais</h2>
              <hr className="border-gray-200 mb-6" />
              
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-[#474747] mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Insira seu email"
                    required
                    className="w-full bg-[#F5F5F5] border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C92071]/20 focus:border-[#C92071]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#474747] mb-2">
                      Nome *
                    </label>
                    <input
                      type="text"
                      name="firstname"
                      value={formData.firstname}
                      onChange={handleChange}
                      placeholder="Insira seu nome"
                      required
                      className="w-full bg-[#F5F5F5] border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C92071]/20 focus:border-[#C92071]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#474747] mb-2">
                      Sobrenome *
                    </label>
                    <input
                      type="text"
                      name="surname"
                      value={formData.surname}
                      onChange={handleChange}
                      placeholder="Insira seu sobrenome"
                      required
                      className="w-full bg-[#F5F5F5] border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C92071]/20 focus:border-[#C92071]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#474747] mb-2">
                      Senha *
                    </label>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Mínimo 6 caracteres"
                      required
                      minLength={6}
                      className="w-full bg-[#F5F5F5] border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C92071]/20 focus:border-[#C92071]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#474747] mb-2">
                      Confirmar Senha *
                    </label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirme sua senha"
                      required
                      minLength={6}
                      className="w-full bg-[#F5F5F5] border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C92071]/20 focus:border-[#C92071]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#474747] mb-2">
                      CPF
                    </label>
                    <input
                      type="text"
                      name="cpf"
                      value={formData.cpf}
                      onChange={handleChange}
                      placeholder="000.000.000-00"
                      maxLength={14}
                      className="w-full bg-[#F5F5F5] border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C92071]/20 focus:border-[#C92071]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#474747] mb-2">
                      Celular
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(00) 00000-0000"
                      className="w-full bg-[#F5F5F5] border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C92071]/20 focus:border-[#C92071]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#474747] mb-6">Informações de Entrega (Opcional)</h2>
              <hr className="border-gray-200 mb-6" />
              
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-[#474747] mb-2">
                    Endereço
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Insira seu endereço"
                    className="w-full bg-[#F5F5F5] border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C92071]/20 focus:border-[#C92071]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#474747] mb-2">
                      Bairro
                    </label>
                    <input
                      type="text"
                      name="neighborhood"
                      value={formData.neighborhood}
                      onChange={handleChange}
                      placeholder="Insira seu bairro"
                      className="w-full bg-[#F5F5F5] border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C92071]/20 focus:border-[#C92071]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#474747] mb-2">
                      Cidade
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Insira sua cidade"
                      className="w-full bg-[#F5F5F5] border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C92071]/20 focus:border-[#C92071]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#474747] mb-2">
                      CEP
                    </label>
                    <input
                      type="text"
                      name="cep"
                      value={formData.cep}
                      onChange={handleChange}
                      placeholder="00000-000"
                      maxLength={9}
                      className="w-full bg-[#F5F5F5] border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C92071]/20 focus:border-[#C92071]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#474747] mb-2">
                      Complemento
                    </label>
                    <input
                      type="text"
                      name="complement"
                      value={formData.complement}
                      onChange={handleChange}
                      placeholder="Insira complemento"
                      className="w-full bg-[#F5F5F5] border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C92071]/20 focus:border-[#C92071]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="receiveOffers"
                  checked={formData.receiveOffers}
                  onChange={handleChange}
                  className="w-5 h-5 text-[#C92071] focus:ring-[#C92071] rounded mt-0.5"
                />
                <span className="text-sm text-gray-600">
                  Quero receber por email ofertas e novidades das lojas da Digital Store. A frequência de envios pode variar de acordo com a interação do cliente.
                </span>
              </label>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="acceptTerms"
                  checked={formData.acceptTerms}
                  onChange={handleChange}
                  required
                  className="w-5 h-5 text-[#C92071] focus:ring-[#C92071] rounded mt-0.5"
                />
                <span className="text-sm text-gray-600">
                  Li e concordo com as <Link to="#" className="text-[#C92071] hover:underline">políticas de privacidade</Link> e <Link to="#" className="text-[#C92071] hover:underline">termos de uso</Link>. *
                </span>
              </label>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#C92071] text-white px-8 py-4 rounded-lg font-bold text-base hover:bg-[#a01759] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Criando conta...' : 'Criar Conta'}
              </button>
            </div>
          </form>
        </div>
      </main>

    </div>
  );
}