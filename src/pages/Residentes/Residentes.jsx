
import {
    Building2,
    Users,
    BriefcaseBusiness,
    CalendarDays,
    BadgeInfo,
    BedDouble,
    Clock
    
} from "lucide-react";
import PageNavigation from "../../components/nav/nav";
import "./Residentes.css";

const accommodation = [
    {
        floor: "Ground Floor",
        rooms: [
            {
                name: "Room 1",
                subtitle: "Large Room",
                residents: [
                    {
                        id: "***",
                        name: "Andres Felipe",
                        warehouse: "***",
                        daysOff: "Monday - Tuesday"
                    },
                    {
                        id: "***",
                        name: "Erick",
                        warehouse: "***",
                        daysOff: "Monday - Tuesday"
                    },
                    {
                        id: "***",
                        name: "Oscar",
                        warehouse: "***",
                        daysOff: "Pending"
                    },
                    {
                        id: "***",
                        name: "Puneet",
                        warehouse: "***",
                        daysOff: "Sunday - Monday"
                    },
                    {
                        id: "***",
                        name: "Abhimanyu",
                        warehouse: "***",
                        daysOff: "Friday - Saturday"
                    },
                    {
                        id: "***",
                        name: "Prathmesh",
                        warehouse: "***",
                        daysOff: "Monday - Tuesday"
                    }
                ]
            },
            {
                name: "Room 2",
                residents: [
                    {
                        id: "***",
                        name: "Henry",
                        Note: "Lider de alojamiento",
                        warehouse: "***",
                        daysOff: "Sunday - Monday"
                    },
                    {
                        id: "***",
                        name: "Wilmer Andres",
                        warehouse: "***",
                        daysOff: "Saturday - Sunday"
                    },
                    {
                        name: "Akshay - On leaving 🔄️",
                        warehouse: "***",
                        daysOff: "On leaving"
                    }
                ]
            }
        ]
    },
    {
        floor: "First Floor",
        rooms: [
            {
                name: "Room 1",
                residents: [
                    {
                        id: "***",
                        name: "Camilo Andres",
                        warehouse: "***",
                        daysOff: "Saturday - Sunday"
                    },
                    {
                        id: "***",
                        name: "Dilan Steven",
                        warehouse: "***",
                        daysOff: "Tuesday - Wednesday"
                    },
                    {
                        id: "***",
                        name: "Kevin Deniel",
                        warehouse: "***",
                        daysOff: "Friday - Saturday"
                    },
                    {
                        vacant: true
                    }
                ]
            },
            {
                name: "Room 2",
                subtitle: "Couple's Room",
                residents: [
                    {
                        id: "***",
                        name: "Julian Felipe",
                        warehouse: "***",
                        daysOff: "Tuesday"
                    },
                    {
                        id: "***",
                        name: "Paula Alejandra Pinilla",
                        warehouse: "***",
                        daysOff: "Tuesday"
                    }
                ]
            },
            {
                name: "Room 3",
                subtitle: "Women Only",
                residents: [
                    {
                        id: "***",
                        name: "Gina Paola",
                        warehouse: "***",
                        daysOff: "Jueves"
                    },
                    {
                        id: "***",
                        name: "Andreia",
                        warehouse: "***",
                        daysOff: "Sunday - Monday"
                    },
                    {
                        id: "***",
                        name: "Zurilma Daniela",
                        warehouse: "***",
                        daysOff: "Pending"
                    },
                    {
                        vacant: true
                    }
                ]
            }
        ]
    }
];

function ResidentCard({ resident }) {
    if (resident.vacant) {
        return (
            <div className="resident-card vacant-card">
                <div className="vacant-icon">
                    <BedDouble size={22} />
                </div>

                <div>
                    <h4>Available Bed</h4>
                    <span>Available</span>
                </div>

                <span className="vacant-badge">Vacant</span>
            </div>
        );
    }

    return (
        <article className="resident-card">

            <div className="resident-header">
                <div className="resident-avatar">
                    <Users size={20} />
                </div>

                <div className="resident-name">
                    <h4>{resident.name}</h4>
                    <span>
                        ID: {resident.id || "Not registered"}
                    </span>
                </div>
            </div>

            <div className="resident-details">

                <div className="resident-detail">
                    <BriefcaseBusiness size={16} />
                    <div>
                        <small>Warehouse</small>
                        <span>{resident.warehouse}</span>
                    </div>
                </div>

                <div className="resident-detail days-detail">
                    <CalendarDays size={16} />
                    <div>
                        <small>Days Off</small>
                        <span>{resident.daysOff}</span>
                    </div>
                </div>

            </div>

        </article>
    );
}

function Accommodation() {
    return (
        <section className="accommodation">

            <header className="accommodation-header">
                <div className="accommodation-title-icon">
                    <Building2 size={26} />
                </div>

                <div>
                    <h2>Accommodation</h2>
                    <p>Resident directory and room information</p>
                </div>
            </header>

            {accommodation.map((floor) => (
                <section
                    className="floor-section"
                    key={floor.floor}
                >
                    <div className="floor-heading">
                        <Building2 size={20} />

                        <h3>{floor.floor}</h3>

                        <span>
                            {floor.rooms.length} rooms
                        </span>
                    </div>

                    <div className="rooms-grid">
                        {floor.rooms.map((room) => (
                            <section
                                className="room-section"
                                key={room.name}
                            >
                                <header className="room-heading">
                                    <div className="room-heading-icon">
                                        <BedDouble size={19} />
                                    </div>

                                    <div>
                                        <h3>{room.name}</h3>
                                        {room.subtitle && (
                                            <span>{room.subtitle}</span>
                                        )}
                                    </div>

                                    <span className="room-count">
                                        {room.residents.filter(
                                            resident => !resident.vacant
                                        ).length} residents
                                    </span>
                                </header>

                                <div className="residents-list">
                                    {room.residents.map((resident, index) => (
                                        <ResidentCard
                                            key={resident.id || resident.name || `vacant-${index}`}
                                            resident={resident}
                                        />
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>
                </section>
            ))}

            <div className="accommodation-note">
                <BadgeInfo size={17} />
                <p>
                    Please keep resident information updated.
                </p>
            </div>
            <PageNavigation
                previous={{
                    name: "Announcements",
                    path: "/house-announcements"
                }}
                next={{
                    name: "Home",
                    path: "/"
                }}
            />
        </section>
    );
}

export default Accommodation;
