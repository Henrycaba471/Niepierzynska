
import { useState } from "react";
import { House, ChevronDown, Check } from "lucide-react";
import "./Header.css";

const languages = [
    { code: "gb", name: "English", label: "EN" },
    { code: "es", name: "Español", label: "ES" },
    { code: "pl", name: "Polski", label: "PL" }
];

function Header() {
    const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
    const [isOpen, setIsOpen] = useState(false);

    const handleLanguageChange = (language) => {
        setSelectedLanguage(language);
        setIsOpen(false);
    };

    return (
        <header className="header">

            {/* Brand */}
            <a href="/" className="header-brand">
                <div className="header-logo">
                    <House size={27} strokeWidth={2} />
                </div>

                <div className="brand-text">
                    <h1>Homa</h1>
                    <span>accommodation Management</span>
                </div>
            </a>

            {/* Language selector */}
            <div className="language-container">

                <button
                    className="language-button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                    aria-controls="language-menu"
                    aria-label="Select language"
                >
                    <span className={`fi fi-${selectedLanguage.code}`}></span>

                    <span className="language-label">
                        {selectedLanguage.label}
                    </span>

                    <ChevronDown
                        size={17}
                        className={isOpen ? "chevron-open" : ""}
                    />
                </button>

                {isOpen && (
                    <div className="lista-banderas" id="language-menu">

                        {languages.map((language) => (
                            <button
                                key={language.code}
                                className={`language-option ${
                                    selectedLanguage.code === language.code
                                        ? "active"
                                        : ""
                                }`}
                                onClick={() => handleLanguageChange(language)}
                            >
                                <span className={`fi fi-${language.code}`}></span>

                                <span>{language.name}</span>

                                {selectedLanguage.code === language.code && (
                                    <Check size={16} />
                                )}
                            </button>
                        ))}

                    </div>
                )}
            </div>

        </header>
    );
}

export default Header;
