import { CalendarDays, Clock } from "lucide-react";
import PageNavigation from "../../components/nav/nav";
import "./Schedule.css";

function ScheduleHouse() {
    return (
        <section className="schedule">

            <div className="schedule-coming-soon">

                <div className="schedule-icon">
                    <CalendarDays size={34} />
                </div>

                <span className="coming-soon-label">
                    COMING SOON
                </span>

                <h2>House Schedule</h2>

                <p>
                    We are working on something useful!
                    The house schedule will be available here soon.
                </p>

                <div className="schedule-status">
                    <Clock size={16} />
                    <span>Available soon</span>
                </div>

            </div>

            <PageNavigation
                previous={{
                    name: "Responsibilities",
                    path: "/house-responsibilities"
                }}
                next={{
                    name: "Announcements",
                    path: "/house-announcements"
                }}
            />

        </section>
    );
}

export default ScheduleHouse;