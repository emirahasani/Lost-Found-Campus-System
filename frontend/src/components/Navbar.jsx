import { Link, useNavigate } from "react-router-dom";

import {
  Search,
  House,
  PlusCircle,
  FolderOpen,
  ShieldCheck
} from "lucide-react";

function Navbar() {

  const navigate = useNavigate();

  const user =
    JSON.parse(
      localStorage.getItem("user")
    );

  const handleLogout = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );

    navigate("/login");

    window.location.reload();

  };

  return (

    <nav className="navbar">

      <Link
        to="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          fontSize: "22px",
          fontWeight: "bold"
        }}
      >
        <Search size={24} />

        SEEU Lost & Found
      </Link>

      <Link
        to="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "5px"
        }}
      >
        <House size={18} />
        Home
      </Link>

      <Link
        to="/create-item"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "5px"
        }}
      >
        <PlusCircle size={18} />
        Create Item
      </Link>

      {user && (

        <Link
          to="/my-items"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px"
          }}
        >
          <FolderOpen size={18} />
          My Items
        </Link>

      )}

      {user?.role === "admin" && (

  <Link
    to="/admin"
    style={{
      display: "flex",
      alignItems: "center",
      gap: "5px"
    }}
  >
    <ShieldCheck size={18} />
    Admin Panel
  </Link>

)}

      {!user ? (
        <>

          <Link to="/login">
            Login
          </Link>

          <Link to="/register">
            Register
          </Link>

        </>
      ) : (
        <>

          <span>
            Welcome, {user.first_name} 👋
          </span>

          <button
            onClick={handleLogout}
          >
            Logout
          </button>

        </>
      )}

    </nav>

  );
}

export default Navbar;