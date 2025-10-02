import { useAuth } from "@/contexts/AuthProvider";

export default function AppBar() {
  const { user, loading } = useAuth();
  return (
    <div className="w-full flex items-center justify-between hidden lg:flex border-b py-2 bg-background text-foreground px-6">
      <h1 className="text-md font-semibold">Handly</h1>
      {!loading && user && (
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">{user.name || user.email}</span>
          {user.avatarUrl && (
            <img src={user.avatarUrl} alt="avatar" className="w-8 h-8 rounded-full object-cover" />
          )}
        </div>
      )}
    </div>
  );
}