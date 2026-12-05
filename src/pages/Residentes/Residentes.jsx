
import {
    Building2,
    Users,
    Phone,
    BriefcaseBusiness,
    CalendarDays,
    BadgeInfo,
    BedDouble
} from "lucide-react";

import "./Residentes.css";

const accommodation = [
    {
        floor: "Piso 0",
        rooms: [
            {
                name: "Habitación 1",
                subtitle: "Habitación grande",
                residents: [
                    {
                        id: "60138872",
                        name: "Andres Felipe Cotacio",
                        whatsapp: "48 504623934",
                        warehouse: "DC3",
                        daysOff: "Lunes - Martes"
                    },
                    {
                        id: "60146445",
                        name: "Erick David Cotacio",
                        whatsapp: "57 3124400100",
                        warehouse: "ECE",
                        daysOff: "Lunes - Martes"
                    },
                    {
                        name: "Oscar",
                        whatsapp: "57 3227076069",
                        warehouse: "—",
                        daysOff: "Pendiente"
                    },
                    {
                        id: "60138919",
                        name: "Puneet Puneet",
                        whatsapp: "48 720897568",
                        warehouse: "DC3",
                        daysOff: "Domingo - Lunes"
                    },
                    {
                        id: "60138911",
                        name: "Abhimanyu Abhimanyu",
                        whatsapp: "48 720897834",
                        warehouse: "DC3",
                        daysOff: "Viernes - Sábado"
                    },
                    {
                        id: "60142335",
                        name: "Prathmesh Patil",
                        whatsapp: "44 7442607952",
                        warehouse: "DC3",
                        daysOff: "Lunes - Martes"
                    }
                ]
            },
            {
                name: "Habitación 2",
                residents: [
                    {
                        id: "60133312",
                        name: "Henry Canizares",
                        whatsapp: "48 883167738",
                        warehouse: "DC3",
                        daysOff: "Domingo - Lunes"
                    },
                    {
                        id: "60138913",
                        name: "Wilmer Andres Arciniegas",
                        whatsapp: "57 3124347717",
                        warehouse: "DC3",
                        daysOff: "Sábado - Domingo"
                    },
                    {
                        name: "Akshay Vivek",
                        whatsapp: "48 504968756",
                        warehouse: "DC3",
                        daysOff: "Pendiente"
                    }
                ]
            }
        ]
    },
    {
        floor: "Piso 1",
        rooms: [
            {
                name: "Habitación 1",
                residents: [
                    {
                        id: "60143235",
                        name: "Camilo Andres Suarez",
                        whatsapp: "57 3006952004",
                        warehouse: "ECE",
                        daysOff: "Sábado - Domingo"
                    },
                    {
                        id: "60139437",
                        name: "Dilan Steven Basto",
                        whatsapp: "57 3206061762",
                        warehouse: "DC3",
                        daysOff: "Martes - Miércoles"
                    },
                    {
                        id: "60144635",
                        name: "Kevin Deniel Ortiz",
                        whatsapp: "57 3206061762",
                        warehouse: "ECE",
                        daysOff: "Viernes - Sábado"
                    },
                    {
                        vacant: true
                    }
                ]
            },
            {
                name: "Habitación 2",
                subtitle: "De pareja",
                residents: [
                    {
                        id: "60148386",
                        name: "Julian Felipe Tovar",
                        whatsapp: "57 3108082695",
                        warehouse: "ECE",
                        daysOff: "Martes"
                    },
                    {
                        id: "60148387",
                        name: "Paula Alejandra Pinilla",
                        whatsapp: "@Paula.pinilla05",
                        warehouse: "ECE",
                        daysOff: "Martes"
                    }
                ]
            },
            {
                name: "Habitación 3",
                subtitle: "Solo mujeres",
                residents: [
                    {
                        id: "60145996",
                        name: "Gina Paola Watts",
                        whatsapp: "@ginawatts_18",
                        warehouse: "LOGICOR",
                        daysOff: "Pendiente"
                    },
                    {
                        id: "60131131",
                        name: "Andreia Dos Oliveira",
                        whatsapp: "48 797675539",
                        warehouse: "DC3",
                        daysOff: "Domingo - Lunes"
                    },
                    {
                        id: "60145753",
                        name: "Zurilma Daniela Diaz",
                        whatsapp: "57 3135163050",
                        warehouse: "LOGICOR",
                        daysOff: "Pendiente"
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
                    <h4>Cama libre</h4>
                    <span>Disponible</span>
                </div>

                <span className="vacant-badge">Vacante</span>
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
                        ID: {resident.id || "No registrado"}
                    </span>
                </div>
            </div>

            <div className="resident-details">

                <div className="resident-detail">
                    <Phone size={16} />
                    <div>
                        <small>WhatsApp</small>
                        <span>{resident.whatsapp}</span>
                    </div>
                </div>

                <div className="resident-detail">
                    <BriefcaseBusiness size={16} />
                    <div>
                        <small>Bodega</small>
                        <span>{resident.warehouse}</span>
                    </div>
                </div>

                <div className="resident-detail days-detail">
                    <CalendarDays size={16} />
                    <div>
                        <small>Días de descanso</small>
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

            {accommodation.map((floor, floorIndex) => (
                <section
                    className="floor-section"
                    key={floor.floor}
                >
                    <div className="floor-heading">
                        <Building2 size={20} />

                        <h3>{floor.floor}</h3>

                        <span>
                            {floor.rooms.length} habitaciones
                        </span>
                    </div>

                    <div className="rooms-grid">
                        {floor.rooms.map((room, roomIndex) => (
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
                                        ).length} residentes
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

        </section>
    );
}

export default Accommodation;
