import { useRef } from "react";
import SectionContainer from "../SectionContainer";

const experiences = [
  {
    id: 1,
    image: "img/experience/1.jpg",
    date: "2024 - 2026",
    company: "Nooks",
    designation: "Senior Software Engineer",
    description: "Early Engineer that built our core AI Prospecting Platform, and AI Sequencing from zero to one. My contributions have evolved Nooks into a multi-product revenue agent platform.",
    link: "https://www.nooks.ai/",
    accent: "#fb64fa",
  },
  {
    id: 2,
    image: "img/experience/1.jpg",
    date: "2023 - 2024",
    company: "Stellar",
    designation: "Senior Software Engineer",
    description: "At Stellar I was the sole engineer on the API Engineering team. I built out a fully-featured API to manage the entire lifecycle of home repairs for large REITs and property management companies.",
    link: "https://mystellar.com/",
    accent: "#5ad1d9",
  },
  {
    id: 3,
    image: "img/experience/2.jpg",
    date: "2022 - 2023",
    company: "Modern Treasury",
    designation: "Software Engineer",
    description: "At Modern Treasury, a Series C FinTech startup for money movement, I built the Ledgers product: a source-of-truth database for transactions and balances in financial platforms.",
    link: "https://www.moderntreasury.com/products/ledgers",
    accent: "#3a8f73",
  },
  {
    id: 4,
    image: "img/experience/3.jpg",
    date: "2020 - 2022",
    company: "MassApply",
    designation: "Founder / CEO",
    description: "Platform for job-seekers to easily apply to companies, cold-email recruiters, and track their applications. Since launching, MassApply has supported 13,000+ total registered users.",
    link: "https://www.massapply.com/",
    accent: "#243a8c",
  },
  {
    id: 5,
    image: "img/experience/4.jpg",
    date: "2021",
    company: "Opendoor",
    designation: "Software Engineer Intern",
    description: "As part of the ML Infra team for Opendoor's home valuation model, I simplified the home value bulk predictions pipeline by consolidating multiple Airflow & Spark based-ETLs.",
    link: "https://www.opendoor.com/",
    accent: "#7aa8ff",
  },
  {
    id: 6,
    image: "img/experience/1.jpg",
    date: "2020",
    company: "Reddit",
    designation: "Software Engineer Intern",
    description: "Worked on the Ads & Monetization team to implement a bid suggestions feature and create a new forecasting service for Reddit’s ad-serving platform. I worked with Python, Thrift, and Airflow.",
    link: "https://www.redditforbusiness.com/advertise",
    accent: "#ff5e7e",
  },
];

const ExperienceCard = ({ experience }) => {
  const ref = useRef(null);
  const down = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const onMouseDown = (e) => {
    down.current = { x: e.clientX, y: e.clientY };
  };
  // Open the link on a plain click, but not when the user dragged to
  // select text (or clicked the company link itself, which navigates on its own).
  const onClick = (e) => {
    if (e.target.closest("a")) return;
    const start = down.current;
    if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 5) return;
    if (window.getSelection()?.toString()) return;
    window.open(experience.link, "_blank", "noopener,noreferrer");
  };
  return (
    <li
      ref={ref}
      onMouseMove={onMove}
      onMouseDown={onMouseDown}
      onClick={onClick}
      style={{ "--accent": experience.accent }}
      className="ns_xp_card"
    >
      <img
        className="popup_image"
        src="img/experience/1.jpg"
        alt="image"
      />
      <div className="list_inner">
        <div className="ns_xp_glow" />
        <div className="short">
          <div className="job">
            <h3>
              <a
                className="ns_xp_link"
                href={experience.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {experience.company}{" "}<i className="icon-link" />
              </a>
            </h3>
            <span className="yellowColor">{experience.date}</span>
          </div>
          <div className="place">
            <span>{experience.designation}</span>
          </div>
        </div>
        <div className="text">
          <p>{experience.description}</p>
        </div>
      </div>
    </li>
  );
};

const Experience = () => {
  return (
    <SectionContainer name="experience">
      <div className="elisc_tm_experience ns_xp_section">
        <div className="tm_content">
          <div className="elisc_tm_title">
            <span>- Experience</span>
            <h3>What I've Worked On</h3>
          </div>
          <div className="list ns_xp_list">
            <ul>
              {experiences.map((experience) => (
                <ExperienceCard experience={experience} key={experience.id} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
};

export default Experience;
