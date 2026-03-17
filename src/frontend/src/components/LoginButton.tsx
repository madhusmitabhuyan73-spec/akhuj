import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut, User } from "lucide-react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function LoginButton() {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
    } else {
      try {
        await login();
      } catch (error: any) {
        if (error.message === "User is already authenticated") {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  return (
    <Button
      variant={isAuthenticated ? "outline" : "ghost"}
      size="sm"
      onClick={handleAuth}
      disabled={isLoggingIn}
      data-ocid="nav.login_button"
      className="gap-1.5"
    >
      {isAuthenticated ? (
        <LogOut className="h-4 w-4" />
      ) : (
        <User className="h-4 w-4" />
      )}
      <span className="hidden sm:inline">
        {isLoggingIn ? "Signing in…" : isAuthenticated ? "Logout" : "Login"}
      </span>
    </Button>
  );
}
