
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./nav.css"

function PageNavigation({ previous, next }) {
    return (
        <footer className="page-navigation">

            {previous ? (
                <Link to={previous.path} className="page-nav-link">
                    <ChevronLeft size={18} />
                    <span>
                        <small>PREVIOUS</small>
                        {previous.name}
                    </span>
                </Link>
            ) : <div />}

            {next && (
                <Link to={next.path} className="page-nav-link next">
                    <span>
                        <small>NEXT</small>
                        {next.name}
                    </span>
                    <ChevronRight size={18} />
                </Link>
            )}

        </footer>
    );
}

export default PageNavigation;
