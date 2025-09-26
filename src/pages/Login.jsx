import { useForm } from "react-hook-form";
import { login as apiLogin } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";

export default function Login() {
  const { register, handleSubmit } = useForm();
  const { login } = useAuth();
  const nav = useNavigate();
  const onSubmit = async (data) => {
    const r = await apiLogin(data.email, data.password);
    login(r.data.token, r.data.user);
    nav("/");
  };
  return (
    <div className="shell flex min-h-screen items-center justify-center">
      <div className="card w-full max-w-sm">
        <div className="card-body">
          <h1 className="mb-1 text-xl font-semibold">Welcome back</h1>
          <p className="mb-4 text-sm text-slate-600">Sign in to continue.</p>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            <Input
              label="Email"
              placeholder="you@example.com"
              {...register("email")}
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              {...register("password")}
            />
            <Button type="submit" variant="primary" className="w-full">
              Sign in
            </Button>
          </form>
          <p className="mt-4 text-center text-xs text-slate-500">
            Admin: admin@example.com / password
          </p>
          <div className="mt-4 text-center">
            <Link to="/" className="text-sm text-blue-600 hover:underline">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
