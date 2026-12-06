
import {
    CalendarDays,
    Clock,
    Users,
    Building2,
    CheckCircle2
} from "lucide-react";

import PageNavigation from "../../components/nav/nav";
import "./Schedule.css";

const cleaningSchedule = [
    {
        date: "December 8, 2026",
        day: "Tuesday",
        floor: "Ground Floor",
        room: "Room 1",
        group: "Group 1",
        residents: [
            "Andres Felipe Cotacio",
            "Erick David Cotacio",
            "Prathmesh Patil"
        ]
    },
    {
        date: "December 13, 2026",
        day: "Sunday",
        floor: "Ground Floor",
        room: "Room 1",
        group: "Group 2",
        residents: [
            "Oscar Castillo",
            "Puneet Puneet",
            "Abhimanyu Abhimanyu"
        ]
    },
    {
        date: "December 17, 2026",
        day: "Thursday",
        floor: "First Floor",
        room: "Room 3",
        group: "Group 1",
        residents: [
            "Gina Paola Watts",
            "Andreia Dos Oliveira",
            "Zurilma Daniela Diaz"
        ]
    },
    {
        date: "December 20, 2026",
        day: "Sunday",
        floor: "Ground Floor",
        room: "Room 2",
        group: "Group 1",
        residents: [
            "Henry Canizares",
            "Wilmer Andres Arciniegas",
            "Akshay Vivek"
        ]
    },
    {
        date: "December 22, 2026",
        day: "Tuesday",
        floor: "First Floor",
        room: "Room 2",
        group: "Group 1",
        residents: [
            "Julian Felipe tovar",
            "Paula Alejandra Pinilla"
        ]
    },
    {
        date: "December 26, 2026",
        day: "Saturday",
        floor: "First Floor",
        room: "Room 1",
        group: "Group 1",
        residents: [
            "Camilo andres Suarez",
            "Dilan Steven Basto",
            "Kevin Deniel Ortiz"
        ]
    }
];

function ScheduleHouse() {
    return (
        <section className="schedule">

            <header className="schedule-header">
                <div className="schedule-icon">
                    <CalendarDays size={26} />
                </div>

                <div>
                    <h2>Cleaning Schedule</h2>
                    <p>House cleaning groups and assigned dates</p>
                </div>
            </header>

            <div className="schedule-month">
                <CalendarDays size={19} />
                <h3>December 2026</h3>
                <span>Monthly schedule</span>
            </div>

            <div className="cleaning-groups">

                {cleaningSchedule.map((item, index) => (
                    <article
                        className="cleaning-card"
                        key={`${item.floor}-${item.room}-${item.group}`}
                    >
                        <div className="cleaning-card-header">

                            <div className="cleaning-date">
                                <span>{item.day}</span>
                                <strong>{item.date.split(" ")[1].replace(",", "")}</strong>
                                <small>December</small>
                            </div>

                            <div className="cleaning-card-info">
                                <span className="cleaning-floor">
                                    <Building2 size={14} />
                                    {item.floor}
                                </span>

                                <h3>{item.room}</h3>
                                <span className="cleaning-group-label">
                                    {item.group}
                                </span>
                            </div>

                        </div>

                        <div className="cleaning-card-body">
                            <div className="cleaning-members-title">
                                <Users size={17} />
                                <span>Assigned residents</span>
                                <small>{item.residents.length} people</small>
                            </div>

                            <div className="cleaning-members">
                                {item.residents.map((resident) => (
                                    <div
                                        className="cleaning-member"
                                        key={resident}
                                    >
                                        <CheckCircle2 size={16} />
                                        <span>{resident}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </article>
                ))}

            </div>

            <div className="schedule-note">
                <Clock size={18} />
                <div>
                    <strong>Cleaning information</strong>

                    {/* Cleaning Areas */}
                    <div className="schedule-note">
                        <Building2 size={20} />

                        <div>
                            <strong>Cleaning Areas</strong>

                            <ul>
                                <li>
                                    <b>Bathrooms:</b> Each room is responsible
                                    for cleaning the bathroom on its floor.
                                </li>
                                <li>
                                    <b>Kitchen:</b> Cleaned by the group assigned
                                    to the cleaning schedule.
                                </li>
                                <li>
                                    <b>Hallways and Common Areas:</b> Cleaned by
                                    the group assigned to the cleaning schedule.
                                </li>
                                <li>
                                    <b>Both Floors:</b> The assigned group is
                                    responsible for the shared areas on both floors.
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Cleaning Confirmation */}
                    <div className="schedule-note cleaning-confirmation">
                        <CheckCircle2 size={20} />

                        <div>
                            <strong>Cleaning Confirmation</strong>

                            <p>
                                Once the cleaning is completed, the assigned group
                                must take photos of the cleaned areas and share
                                them in the WhatsApp group as confirmation.
                            </p>

                            <p>
                                Please make sure the photos clearly show that
                                the assigned cleaning tasks have been completed.
                            </p>
                        </div>
                    </div>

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
