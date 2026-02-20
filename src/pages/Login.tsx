import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { users } from "@/data/users";
import { useAuthStore } from "@/store/auth.store";

// shadcn/ui
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// icons
import { Lock, User, LogIn } from "lucide-react";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleLogin = () => {
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (!user) {
      alert("Invalid credentials");
      return;
    }

    login(user.id, user.username, user.role);
    navigate(
      user.role === "admin" ? "/admin/dashboard" : "/user/home",
      { replace: true }
    );
  };

  return (
    <div className="relative flex flex-column min-h-screen items-center justify-center bg-slate-50 px-6">
      {/* subtle background */}
      <div className="absolute inset-0 -z-10 bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_500px_at_50%_200px,#C9EBFF,transparent)]" />
      </div>

      {/* layout */}
      <div className="grid w-full max-w-5xl grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {/* LOGIN CARD */}
        <Card className="flex flex-col justify-center border-none shadow-2xl ring-1 ring-slate-200">
          <CardHeader className="space-y-2 text-center">
            <div className="flex justify-center">
              <div className="rounded-full bg-primary/10 p-3">
                <Lock className="h-6 w-6 text-primary" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold tracking-tight">
              Welcome back
            </CardTitle>
            <CardDescription>
              Enter your credentials to access your account
            </CardDescription>
          </CardHeader>

          <CardContent className="grid gap-5">
            {/* Username */}
            <div className="grid gap-2">
              <Label htmlFor="username">Username</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="username"
                  placeholder="Username"
                  className="pl-10"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>

            {/* Password */}
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="pl-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex flex-col gap-3">
            <Button
              className="w-full h-11 text-base group transition-all hover:scale-[1.02] active:scale-[0.98]"
              onClick={handleLogin}
            >
              <span className="flex items-center gap-2">
                Sign In
                <LogIn className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              Demo mode enabled • No real authentication
            </p>
          </CardFooter>
        </Card>

        {/* DEMO INFO */}
        <div className="hidden md:flex flex-col justify-center space-y-4 rounded-xl border bg-white/70 p-6 shadow-lg backdrop-blur">
          <h3 className="text-lg font-semibold">Demo Accounts</h3>
          <p className="text-sm text-muted-foreground">
            Use the following credentials to explore the application.
          </p>

          <div className="space-y-4 text-sm">
            {/* User */}
            <div className="rounded-md border p-4 space-y-1">
              <p className="font-medium">User Account</p>
              <p className="flex justify-between">
                <span className="text-muted-foreground">Username</span>
                <span className="font-mono">yash</span>
              </p>
              <p className="flex justify-between">
                <span className="text-muted-foreground">Password</span>
                <span className="font-mono">1234</span>
              </p>
            </div>

            {/* Admin */}
            <div className="rounded-md border p-4 space-y-1">
              <p className="font-medium">Admin Account</p>
              <p className="flex justify-between">
                <span className="text-muted-foreground">Username</span>
                <span className="font-mono">admin</span>
              </p>
              <p className="flex justify-between">
                <span className="text-muted-foreground">Password</span>
                <span className="font-mono">admin123</span>
              </p>
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            This project uses mock authentication for demo purposes only.
          </p>
        </div>
      </div>
    </div>
  );
}