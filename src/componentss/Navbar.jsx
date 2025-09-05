import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import supabase from "../supabaseClient";

const API_KEY = "e54df3b09c9c7e59158b9c3ef5b86a5c";
const BASE_URL = "https://api.themoviedb.org/3";

export default function Navbar() {
  const [showSearch, setShowSearch] = useState(false);
  const [currentUser, setCurrentUser] = useState("User 1");
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [activeSection, setActiveSection] = useState("home");
  const userMenuRef = useRef(null);
  const navigate = useNavigate();

  const users = [
    { name: "User 1", avatar: "https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png" },
    { name: "User 2", avatar: "https://static.vecteezy.com/system/resources/previews/014/194/215/original/avatar-icon-human-a-person-s-badge-social-media-profile-symbol-the-symbol-of-a-person-vector.jpg" },
    { name: "User 3", avatar: "https://img.freepik.com/premium-vector/cute-woman-avatar-profile-vector-illustration_1058532-14546.jpg?w=2000" },
    { name: "User 4", avatar: "https://img.freepik.com/premium-photo/graphic-designer-digital-avatar-generative-ai_934475-9292.jpg?w=2000" },
    { name: "User 5", avatar: "https://as2.ftcdn.net/v2/jpg/02/79/66/93/1000_F_279669366_Lk12QalYQKMczLEa4ySjhaLtx1M2u7e6.jpg" }
  ];

  useEffect(() => {
    function handleClickOutside(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    }
    if (showUserMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showUserMenu]);

  async function fetchMoviesByQuery(q) {
    if (!q) {
      setResults([]);
      return;
    }
    try {
      const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(q)}`);
      const data = await res.json();
      setResults(data.results || []);
    } catch (e) {
      console.error(e);
      setResults([]);
    }
  }

  async function fetchPopular(type) {
    try {
      const res = await fetch(`${BASE_URL}/${type}/popular?api_key=${API_KEY}`);
      const data = await res.json();
      setResults(data.results || []);
    } catch (e) {
      console.error(e);
      setResults([]);
    }
  }

  const handleNavClick = (section) => {
    setActiveSection(section);
    setShowSearch(false);
    setQuery("");
    setResults([]);

    if (section === "search") {
      setShowSearch(true);
    } else if (section === "tv shows") {
      fetchPopular("tv");
    } else if (section === "movies") {
      fetchPopular("movie");
    }
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    fetchMoviesByQuery(val);
  };

  // ✅ Updated Sign Out function with redirect to /auth
  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Error signing out:", error.message);
    } else {
      navigate("/auth");
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full bg-black bg-opacity-90 flex items-center justify-between px-8 py-4 z-50">
        <div className="flex items-center space-x-6">
          <h1
            className="text-red-600 text-3xl font-bold cursor-pointer"
            onClick={() => handleNavClick("home")}
          >
            NETFLIX
          </h1>
          <ul className="hidden md:flex items-center space-x-6 text-white text-sm font-medium">
            {["Home", "TV Shows", "Movies", "My List"].map((item) => (
              <li
                key={item}
                onClick={() => handleNavClick(item.toLowerCase())}
                className={`cursor-pointer hover:text-gray-300 ${activeSection === item.toLowerCase() ? "text-red-600" : ""}`}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center space-x-4 relative">
          {/* Search Button */}
          <button
            onClick={() => setShowSearch((prev) => !prev)}
            className="focus:outline-none"
          >
            <svg
              className="w-6 h-6 text-white cursor-pointer hover:text-gray-300"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
            </svg>
          </button>

          {/* User Menu */}
          <div className="relative" ref={userMenuRef}>
            <img
              onClick={() => setShowUserMenu((prev) => !prev)}
              className="w-8 h-8 rounded cursor-pointer border-2 border-gray-300"
              src={users.find((u) => u.name === currentUser)?.avatar}
              alt={currentUser}
            />
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-black border border-gray-700 rounded shadow-lg">
                {users.map((user) => (
                  <div
                    key={user.name}
                    onClick={() => {
                      setCurrentUser(user.name);
                      setShowUserMenu(false);
                    }}
                    className={`flex items-center px-4 py-2 text-white cursor-pointer hover:bg-gray-800 ${
                      user.name === currentUser ? "bg-gray-700" : ""
                    }`}
                  >
                    <img src={user.avatar} alt={user.name} className="w-6 h-6 rounded-full mr-2" />
                    {user.name}
                  </div>
                ))}
                <div className="border-t border-gray-700"></div>
                <div
                  onClick={handleSignOut}
                  className="px-4 py-2 text-red-500 cursor-pointer hover:bg-gray-800"
                >
                  Sign Out
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Search Results Section */}
      {activeSection !== "home" && (
        <div className="pt-24 px-8 bg-black min-h-screen text-white">
          {showSearch && (
            <input
              type="text"
              value={query}
              onChange={handleSearchChange}
              placeholder="Search movies..."
              className="w-full max-w-md p-2 rounded bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-red-600 mb-6"
              autoFocus
            />
          )}
          {results.length === 0 ? (
            <div className="text-gray-400 text-lg">No results found.</div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {results.map((item) => (
                <div key={item.id} className="bg-gray-800 rounded overflow-hidden">
                  <img
                    src={item.poster_path ? `https://image.tmdb.org/t/p/w300${item.poster_path}` : "https://via.placeholder.com/300x450?text=No+Image"}
                    alt={item.title || item.name}
                    className="w-full h-auto"
                  />
                  <div className="p-2 text-sm">
                    <h3 className="font-semibold truncate">{item.title || item.name}</h3>
                    <p className="text-gray-400 text-xs">{item.release_date || item.first_air_date || "Unknown"}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
