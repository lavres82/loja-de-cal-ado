import { isRouteErrorResponse, Link, useRouteError } from 'react-router';

export function ErrorPage() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? error.statusText || String(error.data) || 'Página não encontrada'
    : error instanceof Error
    ? error.message
    : 'Ocorreu um erro inesperado.';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-4xl font-bold">Ops!</h1>
      <p className="text-lg text-slate-700">{message}</p>
      <p className="text-sm text-slate-500">404 Not Found</p>
      <Link
        to="/"
        className="rounded-full bg-black px-6 py-3 text-white transition hover:bg-slate-800"
      >
        Voltar para a home
      </Link>
    </div>
  );
}
