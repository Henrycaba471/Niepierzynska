
import {
  BookOpen,
  ClipboardList,
  CalendarDays,
  Megaphone,
  ArrowRight,
  Info,
  House,
  Users
} from "lucide-react";

import "./Home.css";

const services = [
  {
    title: "House Rules",
    description: "Living guidelines",
    icon: BookOpen,
    link: "/house-rules"
  },
  {
    title: "Responsibilities",
    description: "Shared duties",
    icon: ClipboardList,
    link: "/house-responsibilities"
  },
  {
    title: "Schedule",
    description: "Weekly organization",
    icon: CalendarDays,
    link: "/house-schedule"
  },
  {
    title: "Announcements",
    description: "House updates",
    icon: Megaphone,
    link: "/house-announcements"
  },
  {
    title: "Reidentes",
    description: "House residentes",
    icon: Users,
    link: "/house-residentes"
  }
];

function Home() {
  return (
    <main className="home-container">

      {/* Welcome section */}
      <section className="hero-section">

        <div className="hero-content">
          <p className="hero-label">
            WELCOME TO YOUR ACCOMMODATION
          </p>

          <h2>Everything in one place.</h2>

          <p className="hero-description">
            Information, rules and important updates
            for residents.
          </p>
        </div>

        <div className="accommodation-card">
          <HouseIcon />

          <div>
            <h3>NIEPIERZYŃSKA 4</h3>
            <span>HOUSE #2 · WROCŁAW</span>
          </div>
        </div>

      </section>

      {/* Services */}
      <section className="services-section">

        <div className="section-heading">
          <h2>Resident Services</h2>
          <p>Choose a section to find what you need.</p>
        </div>

        <div className="services-grid">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <a
                href={service.link}
                className="service-card"
                key={service.title}
              >
                <Icon className="service-icon" size={38} />

                <div className="service-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>

                <ArrowRight
                  className="service-arrow"
                  size={20}
                />
              </a>
            );
          })}

        </div>
      </section>

      {/* Important information */}
      <section className="important-card">
        <Info size={30} />

        <div>
          <h3>Important information</h3>
          <p>
            Check announcements and accommodation
            guidelines regularly.
          </p>
        </div>
      </section>
    </main>
  );
}

function HouseIcon() {
  return (
    <div className="accommodation-icon">
      <House size={36} strokeWidth={1.8} />
    </div>
  );
}

export default Home;
