
import { Code2 } from "lucide-react";
import "./Footer.css";

function Footer() {
    return (
        <footer className="homa-footer">
            <div className="footer-brand">
                <div className="footer-logo">
                    HC
                </div>

                <div className="footer-brand-info">
                    <h3>HOMA</h3>
                    <span>ACCOMMODATION MANAGEMENT</span>
                </div>
            </div>

            <div className="footer-divider"></div>

            <div className="footer-description">
                <p>
                    A better place starts with us.
                </p>

                <span>
                    Organization · Respect · Community
                </span>
            </div>

            <div className="footer-divider"></div>

            <div className="footer-author">
                <Code2 size={20} />

                <div>
                    <p>
                        Designed & Developed by
                    </p>

                    <strong>Henry Canizares</strong>

                    <span>
                        Independent project · 2026
                    </span>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
