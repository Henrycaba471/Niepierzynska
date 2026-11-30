
import {
    Sparkles,
    Utensils,
    ShowerHead,
    Trash2,
    Sofa,
    AlertCircle,
    Handshake
} from "lucide-react";

import PageNavigation from "../../components/nav/nav";
import "./Responsabilities.css";

const responsibilities = [
    {
        number: "01",
        title: "Cleanliness",
        description: "Keep your room and shared areas clean. Always clean up after yourself.",
        icon: Sparkles
    },
    {
        number: "02",
        title: "Kitchen Care",
        description: "Wash your dishes after every use. Clean countertops, tables and appliances.",
        icon: Utensils
    },
    {
        number: "03",
        title: "Bathroom Maintenance",
        description: "Leave the bathroom clean and tidy after every use. Help keep shared facilities in good condition.",
        icon: ShowerHead
    },
    {
        number: "04",
        title: "Waste Management",
        description: "Dispose of rubbish properly and follow the house recycling guidelines.",
        icon: Trash2
    },
    {
        number: "05",
        title: "Shared Spaces",
        description: "Keep shared spaces organized. Return furniture and common items to their proper places.",
        icon: Sofa
    },
    {
        number: "06",
        title: "Report Problems",
        description: "Report any damage, maintenance issues or problems in the accommodation.",
        icon: AlertCircle
    },
    {
        number: "07",
        title: "Cooperation",
        description: "Participate in shared responsibilities and cooperate with other residents to maintain a pleasant environment.",
        icon: Handshake
    }
];

function Responsibilities() {
    return (
        <main className="responsibilities">

            <header className="responsibilities-heading">
                <div className="responsibilities-title-icon">
                    <Handshake size={25} />
                </div>

                <div>
                    <h1>Responsibilities</h1>
                    <p>Shared duties, shared respect.</p>
                </div>
            </header>

            <section className="responsibilities-intro">
                <h2>Everyone Plays a Part</h2>

                <p>
                    Living together means sharing responsibilities.
                    Every resident has a role in keeping our
                    accommodation clean, organized and comfortable.
                </p>
            </section>

            <section className="responsibilities-list">

                {responsibilities.map((item) => {
                    const Icon = item.icon;

                    return (
                        <article
                            className="responsibility-card"
                            key={item.number}
                        >
                            <div className="responsibility-icon">
                                <Icon size={23} />
                            </div>

                            <div className="responsibility-content">

                                <span className="responsibility-number">
                                    DUTY {item.number}
                                </span>

                                <h3>{item.title}</h3>

                                <span className="responsibility-translation">
                                    {item.translation}
                                </span>

                                <p>{item.description}</p>

                                <p className="responsibility-spanish">
                                    {item.spanish}
                                </p>

                            </div>
                        </article>
                    );
                })}

            </section>

            <div className="responsibilities-important">
                <h3>Together We Make a Difference</h3>

                <p>
                    A comfortable home depends on everyone's
                    cooperation and commitment.
                </p>
            </div>

            <PageNavigation
                previous={{
                    name: "House Rules",
                    path: "/house-rules"
                }}
                next={{
                    name: "House Schedule",
                    path: "/house-schedule"
                }}
            />

        </main>
    );
}

export default Responsibilities;
