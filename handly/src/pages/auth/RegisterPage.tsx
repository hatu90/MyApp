import React, { useState } from "react";
import { useNavigate } from "react-router";
import Service from "@/services/Service";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AccountMode } from "@/entities";
import { Label } from "@/components/ui/label";

export default function RegisterPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [accountType, setAccountType] = useState<AccountMode>(AccountMode.USER);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      const user = await Service.instance.auth.register(email, password, firstName, lastName);

      await Service.instance.data.account.create(
        user.id, 
        { 
          firstName, 
          lastName, 
          currentMode: accountType,
          fcmToken: window.sessionStorage.getItem('fcmToken')!
        });
      if (accountType === AccountMode.USER) {
        navigate("/explore");
      } else {
        navigate("/retailers");
      }
    } catch (err: any) {
      setError(err.message || "Registration failed");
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
        <h1 className="text-3xl font-bold mb-0">Register</h1>
        <p>to start new journeys with us</p>
        <div className="space-y-4 mt-6">
          <Input
            placeholder="First Name"
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
            required
            className="bg-background"
          />
          <Input
            placeholder="Last Name"
            value={lastName}
            onChange={e => setLastName(e.target.value)}
            required
            className="bg-background"
          />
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
          <Input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            required
            className="bg-background"
          />
          <Label htmlFor="account-type">Register as</Label>
          <Select value={accountType} onValueChange={v => setAccountType(v as AccountMode)}>
            <SelectTrigger>
              <SelectValue placeholder="Register as..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={AccountMode.USER}>User</SelectItem>
              <SelectItem value={AccountMode.RETAILER}>Retailer</SelectItem>
            </SelectContent>
          </Select>
        </div>
        {error && <div className="text-red-500 text-sm text-center">{error}</div>}
        <Button type="submit" className="w-full mt-2" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </Button>
      </form>
    </div>
  );
}
