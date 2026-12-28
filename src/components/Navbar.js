const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const Navbar = ({ activeSection, onNavigate }) => {
  return (
    <nav className="navbar">
      <ul className="nav-list">
        {NAV_ITEMS.map(({ id, label }) => (
          <li
            key={id}
            className={activeSection === id ? "nav-active" : ""}
            onClick={() => onNavigate(id)}
          >
            {label}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
