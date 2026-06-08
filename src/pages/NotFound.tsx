import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">
      <div className="max-w-xl rounded-3xl bg-white p-10 text-center shadow-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
          404 error
        </p>
        <h1 className="mt-6 text-5xl font-bold text-slate-900">Page not found</h1>
        <p className="mt-4 text-slate-600">
          The page you are looking for does not exist. Please return to the dashboard or login page.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block rounded-2xl bg-sky-600 px-8 py-3 text-white transition hover:bg-sky-700"
        >
          Go to login
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
