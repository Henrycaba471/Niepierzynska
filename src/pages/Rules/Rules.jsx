
import {
    BookOpen,
    Sparkles,
    Utensils,
    ShowerHead,
    Volume2,
    Users,
    ShieldCheck,
    ChevronLeft,
    ChevronRight,
    Hand
} from "lucide-react";

import { Link } from "react-router-dom";
import "./Rules.css"
import PageNavigation from "../../components/nav/nav";

const rules = [
    {
        number: "01",
        title: "Cleanliness & Shared Spaces",
        description: "Keep common areas clean and organized. Clean up after yourself and respect shared spaces.",
        icon: Sparkles
    },
    {
        number: "02",
        title: "Kitchen Rules",
        description: "Clean dishes and surfaces after use. Do not leave personal belongings in shared areas.",
        icon: Utensils
    },
    {
        number: "03",
        title: "Bathroom & Shower",
        description: "Leave the bathroom clean after use. Respect other residents' time and needs.",
        icon: ShowerHead
    },
    {
        number: "04",
        title: "Respect & Quiet Hours",
        description: "Respect other residents. Avoid excessive noise, especially during rest hours.",
        icon: Volume2
    },
    {
        number: "05",
        title: "Visitors",
        description: "Follow the accommodation's visitor policies and respect everyone's privacy.",
        icon: Users
    },
    {
        number: "06",
        title: "Safety & Security",
        description: "Take care of the property and make sure doors and entrances remain secure.",
        icon: ShieldCheck
    },
    {
        number: "07",
        title: "Respect Other People's Belongings",
        description: "Do not take, use or consume anything that belongs to another resident without their permission. This includes food and drinks stored in the refrigerator, as well as any personal belongings kept anywhere in the accommodation.",
        icon: Hand
    }
];

function HouseRules() {
    return (
        <main className="house-rules">

            <header className="rules-heading">
                <div className="rules-title-icon">
                    <BookOpen size={25} />
                </div>

                <div>
                    <h1>House Rules</h1>
                    <p>Living together, respecting each other.</p>
                </div>
            </header>

            <section className="rules-intro">
                <h2>Our House, Our Responsibility</h2>

                <p>
                    To keep our accommodation clean, safe and
                    comfortable, everyone is expected to follow
                    these rules.
                </p>
            </section>

            <section className="rules-list">

                {rules.map((rule) => {
                    const Icon = rule.icon;

                    return (
                        <article
                            className="rule-card"
                            key={rule.number}
                        >
                            <div className="rule-icon">
                                <Icon size={23} />
                            </div>

                            <div className="rule-content">
                                <span className="rule-number">
                                    RULE {rule.number}
                                </span>

                                <h3>{rule.title}</h3>

                                <p>{rule.description}</p>
                            </div>
                        </article>
                    );
                })}

            </section>

            <div className="rules-important">
                <h3>Important Information</h3>
                <p>
                    These rules help everyone enjoy a clean,
                    respectful and safe living environment.
                </p>
            </div>
            <PageNavigation
                previous={{
                    name: "Home",
                    path: "/"
                }}
                next={{
                    name: "Responsibilities",
                    path: "/house-responsibilities"
                }}
            />
        </main>
    );
}

export default HouseRules;
