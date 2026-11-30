
import { House, ChevronDown } from "lucide-react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <a href="/" className="header-brand">
        <div className="header-logo">
          <House size={32} />
        </div>

        <div className="brand-text">
          <h1>Homa</h1>
          <span>House Management</span>
        </div>
      </a>


      <button className="language-button">
        <span className="fi fi-gb"></span>
        <span></span>

        <ChevronDown size={16} />
      </button>

      <section className="lista-banderas">
        <span className="fi fi-gb"></span>
        <span className="fi fi-es"></span>
        <span className="fi fi-pl"></span>
        <span></span>
      </section>

    </header>
  );


}

export default Header;
