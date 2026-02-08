// components/Navbar.jsx
import { useState } from "react";
import { NavLink } from "react-router-dom"; // if using react-router
// or use <a> tags if it's a simple site

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex justify-between items-center h-16 md:h-18">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="/" className="flex items-center space-x-2">
              <div className="w-9 h-9 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xl">
                B
              </div>
              <span className="text-white font-semibold text-xl tracking-tight">
                SPIRETECH
              </span>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            <NavItem to="/" label="Home" />

            <Dropdown
              label="About Us"
              items={[
                { label: "Company Overview", to: "/about" },
                { label: "Our Legacy", to: "/legacy" },
                { label: "Leadership", to: "/leadership" },
              ]}
            />

            <Dropdown
              label="Properties"
              items={[
                { label: "Residential", to: "/residential" },
                { label: "Commercial", to: "/commercial" },
                { label: "Ongoing Projects", to: "/projects" },
                { label: "Completed Projects", to: "/completed" },
              ]}
            />

            <NavItem to="/landowners" label="Landowners" />
            <NavItem to="/businesses" label="Businesses" />
            <NavItem to="/construction-status" label="Construction Status" />
            <NavItem to="/nrb" label="NRB" />
            <NavItem to="/contact" label="Contact" />
            <NavItem to="/arshi-haider" label="Arshi Haider" highlight />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu (dropdown) */}
      {isMobileOpen && (
        <div className="md:hidden border-t border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <MobileNavItem to="/" label="Home" />
            <MobileDropdown label="About Us">
              <MobileSubItem to="/about" label="Company Overview" />
              <MobileSubItem to="/legacy" label="Our Legacy" />
              <MobileSubItem to="/leadership" label="Leadership" />
            </MobileDropdown>
            <MobileDropdown label="Properties">
              <MobileSubItem to="/residential" label="Residential" />
              <MobileSubItem to="/commercial" label="Commercial" />
              <MobileSubItem to="/projects" label="Ongoing Projects" />
              <MobileSubItem to="/completed" label="Completed Projects" />
            </MobileDropdown>
            <MobileNavItem to="/landowners" label="Landowners" />
            <MobileNavItem to="/businesses" label="Businesses" />
            <MobileNavItem
              to="/construction-status"
              label="Construction Status"
            />
            <MobileNavItem to="/nrb" label="NRB" />
            <MobileNavItem to="/contact" label="Contact" />
            <MobileNavItem to="/arshi-haider" label="Arshi Haider" highlight />
          </div>
        </div>
      )}
    </nav>
  );
};

// Reusable Components
const NavItem = ({ to, label, highlight = false }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        isActive
          ? "bg-gray-800 text-white"
          : highlight
            ? "text-blue-400 hover:text-blue-300"
            : "text-gray-300 hover:text-white hover:bg-gray-800"
      }`
    }
  >
    {label}
  </NavLink>
);

const Dropdown = ({ label, items }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className="px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-800 transition-colors flex items-center gap-1">
        {label}
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-1 w-56 bg-gray-900 border border-gray-700 rounded-md shadow-xl py-1 z-50">
          {items.map((item, idx) => (
            <NavLink
              key={idx}
              to={item.to}
              className={({ isActive }) =>
                `block px-4 py-2.5 text-sm ${
                  isActive
                    ? "bg-gray-800 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
};

// Mobile versions
const MobileNavItem = ({ to, label, highlight }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `block px-3 py-3 rounded-md text-base font-medium ${
        isActive
          ? "bg-gray-800 text-white"
          : highlight
            ? "text-blue-400"
            : "text-gray-300 hover:bg-gray-800 hover:text-white"
      }`
    }
  >
    {label}
  </NavLink>
);

const MobileDropdown = ({ label, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center px-3 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-md text-base font-medium"
      >
        {label}
        <svg
          className={`w-5 h-5 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      {isOpen && <div className="pl-4 bg-gray-950/50">{children}</div>}
    </div>
  );
};

const MobileSubItem = ({ to, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `block px-4 py-3 text-sm ${
        isActive
          ? "bg-gray-800 text-white"
          : "text-gray-400 hover:bg-gray-800 hover:text-white"
      }`
    }
  >
    {label}
  </NavLink>
);

export default Navbar;
