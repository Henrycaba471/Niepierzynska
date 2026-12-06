import { Megaphone, Clock } from "lucide-react";
import PageNavigation from "../../components/nav/nav";
import "./Announcements.css";

function AnnouncementsHouse() {
    return (
        <section className="announcements">

            <div className="announcements-coming-soon">

                <div className="announcements-icon">
                    <Megaphone size={34} />
                </div>

                <span className="coming-soon-label">
                    COMING SOON
                </span>

                <h2>House Announcements</h2>

                <p>
                    Stay informed! Important house news and
                    updates will be shared here soon.
                </p>

                <div className="announcements-status">
                    <Clock size={16} />
                    <span>Available soon</span>
                </div>

            </div>

            <PageNavigation
                previous={{
                    name: "Schedule",
                    path: "/house-schedule"
                }}
                next={{
                    name: "Residentes",
                    path: "/house-residentes"
                }}
            />

        </section>
    );
}

export default AnnouncementsHouse;