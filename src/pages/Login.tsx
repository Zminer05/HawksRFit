import { Link } from "react-router-dom";

function Login() {
  return (
    <main className="p-6">
      <h2 className="text-2xl font-bold">Login</h2>
      <p className="mt-2 text-slate-600">Sign in to continue.</p>

      <div className="mt-6 text-sm text-slate-600">
        <span>Don&apos;t have an account yet? </span>
        <Link
          to="/registration"
          className="font-semibold text-sky-600 hover:text-sky-800"
        >
          Create one here.
        </Link>
      </div>
    </main>
  );
}

export default Login;
