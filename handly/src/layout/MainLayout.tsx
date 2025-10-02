import AppBar from "@/components/AppBar";
import NavigationBar from "@/components/NavigationBar";
import Sidebar from "@/components/Sidebar";
import { useAuth } from "@/contexts/AuthProvider";
import { Outlet, useNavigate } from "react-router";

export function CommonLayout() {
  const { user } = useAuth();

  return (
    <>
      <AppBar />
      <div className="flex-1 flex overflow-hidden justify-center md:gap-4">
        {
          user && <Sidebar />
        }
        <div className="w-screen sm:w-3xl p-4 overflow-y-auto sm:overflow-hidden mb-20 md:mb-0">
          <Outlet />
        </div>
      </div>
      <NavigationBar />
    </>
  );
}

export default function ProtectedLayout() {
  const { user, loading } = useAuth();
  const navigate =  useNavigate();
  
  if (loading) {
    return <div className="flex-1 flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    navigate("/login");
  }


  return (
    <CommonLayout />
  )
}
