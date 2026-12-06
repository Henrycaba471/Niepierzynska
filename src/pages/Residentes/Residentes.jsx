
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
                        id: "60138***",
                        name: "Andres Felipe Cotacio",
                        warehouse: "DC3",
                        daysOff: "Monday - Tuesday"
                    },
                    {
                        id: "60146***",
                        name: "Erick David Cotacio",
                        warehouse: "ECE",
                        daysOff: "Monday - Tuesday"
                    },
                    {
                        id: "60244***",
                        name: "Oscar Castillo",
                        warehouse: "LOGICOR",
                        daysOff: "Pending"
                    },
                    {
                        id: "60138***",
                        name: "Puneet Puneet",
                        warehouse: "DC3",
                        daysOff: "Sunday - Monday"
                    },
                    {
                        id: "60138***",
                        name: "Abhimanyu Abhimanyu",
                        warehouse: "DC3",
                        daysOff: "Friday - Saturday"
                    },
                    {
                        id: "60142***",
                        name: "Prathmesh Patil",
                        warehouse: "DC3",
                        daysOff: "Monday - Tuesday"
                    }
                ]
            },
            {
                name: "Room 2",
                residents: [
                    {
                        id: "60133***",
                        name: "Henry Canizares",
                        Note: "Lider de alojamiento",
                        warehouse: "DC3",
                        daysOff: "Sunday - Monday"
                    },
                    {
                        id: "60138***",
                        name: "Wilmer Andres Arciniegas",
                        warehouse: "DC3",
                        daysOff: "Saturday - Sunday"
                    },
                    {
                        name: "Akshay Vivek - On leaving 🔄️",
                        warehouse: "DC3",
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
                        id: "60143***",
                        name: "Camilo Andres Suarez",
                        warehouse: "ECE",
                        daysOff: "Saturday - Sunday"
                    },
                    {
                        id: "60139***",
                        name: "Dilan Steven Basto",
                        warehouse: "DC3",
                        daysOff: "Tuesday - Wednesday"
                    },
                    {
                        id: "60144***",
                        name: "Kevin Deniel Ortiz",
                        warehouse: "ECE",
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
                        id: "60148***",
                        name: "Julian Felipe Tovar",
                        warehouse: "ECE",
                        daysOff: "Tuesday"
                    },
                    {
                        id: "60148***",
                        name: "Paula Alejandra Pinilla",
                        warehouse: "ECE",
                        daysOff: "Tuesday"
                    }
                ]
            },
            {
                name: "Room 3",
                subtitle: "Women Only",
                residents: [
                    {
                        id: "60145***",
                        name: "Gina Paola Watts",
                        warehouse: "LOGICOR",
                        daysOff: "Jueves"
                    },
                    {
                        id: "60131***",
                        name: "Andreia Dos Oliveira",
                        warehouse: "DC3",
                        daysOff: "Sunday - Monday"
                    },
                    {
                        id: "60145***",
                        name: "Zurilma Daniela Diaz",
                        warehouse: "LOGICOR",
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
