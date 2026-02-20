import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth.store";
import { useNavigate } from "react-router-dom";

export default function TopNavbar() {
  const { username, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="h-14 w-full border-b bg-slate-900 text-white flex items-center justify-between px-6">
      {/* Left */}
      <div className="text-lg font-bold tracking-wide">
        Finance<span className="text-emerald-400">bro</span>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <span className="text-sm text-slate-300">
          Hi, <span className="text-white font-medium">{username}</span>
        </span>

        <Button
          variant="secondary"
          size="sm"
          onClick={handleLogout}
          className="bg-slate-800 text-white hover:bg-slate-700"
        >
          Logout
        </Button>
      </div>
    </header>
  );
}