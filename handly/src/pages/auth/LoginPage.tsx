import React, { useState } from "react";
import { useNavigate } from "react-router";
import Service from "@/services/Service";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const user = await Service.instance.auth.login(email, password);
      await Service.instance.data.account.update(
        user.id, 
        {
          fcmToken: window.sessionStorage.getItem("fcmToken")!,
          lastLogin: new Date()
        }
      );
      navigate("/explore");
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-card shadow-lg rounded-xl p-8 space-y-6 border-0 md:border"
      >
        <h1 className="text-3xl font-bold text-center">Sign in</h1>
        <div className="space-y-4 mt-4">
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            className="bg-background"
          />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            className="bg-background"
          />
        </div>
        {error && <div className="text-red-500 text-sm text-center">{error}</div>}
        <Button type="submit" className="w-full mt-2" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </Button>
      </form>
    </div>
  );
}
