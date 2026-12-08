
import { useNavigate } from "react-router-dom";
import { LogOut, LayoutDashboard } from "lucide-react";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("liliesUser") || "null"
  );

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#f8f6f2]">

      {/* Navigation */}
      <nav className="bg-[#003b36] text-white px-8 py-5 flex justify-between items-center">

        <h1 className="text-2xl font-bold">
          Lilies
        </h1>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm hover:text-orange-200 transition"
        >
          <LogOut size={18} />
          Logout
        </button>

      </nav>

      {/* Dashboard content */}
      <main className="max-w-7xl mx-auto px-6 py-12">

        <div className="flex items-center gap-3 mb-8">
          <LayoutDashboard size={30} className="text-[#003b36]" />

          <h2 className="text-3xl font-bold text-[#003b36]">
            Dashboard
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-8">

          <h3 className="text-2xl font-semibold text-[#003b36] mb-3">
            Welcome, {user?.firstName || "User"}!
          </h3>

          <p className="text-gray-500">
            You have successfully logged into your Lilies account.
          </p>

          <div className="mt-8 bg-[#f8f6f2] rounded-lg p-6">
            <p className="text-sm text-gray-500 mb-2">
              Registered email address
            </p>

            <p className="font-semibold text-[#003b36]">
              {user?.email}
            </p>
          </div>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;
