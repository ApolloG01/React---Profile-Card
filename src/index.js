import React from "react";

import ReactDOM from "react-dom/client";

import "./styles.css";

const skills = [
  {
    skill: "HTML+CSS",
    level: "advanced",
    color: "#2662EA",
  },
  {
    skill: "JavaScript",
    level: "advanced",
    color: "#EFD81D",
  },
  {
    skill: "Web Design",
    level: "advanced",
    color: "#C3DCAF",
  },
  {
    skill: "Git and GitHub",
    level: "intermediate",
    color: "#E84F33",
  },
  {
    skill: "React",
    level: "advanced",
    color: "#60DAFB",
  },
  {
    skill: "Svelte",
    level: "beginner",
    color: "#FF3B00",
  },
];

function App() {
  return (
    <div className="card">
      <Avatar />

      <div className="data ">
        <Intro />
        <SkillList />
      </div>
    </div>
  );
}

function Avatar() {
  return <img className="avatar" src="./moi.png" alt="Sorri Darbo" />;
}

function Intro() {
  return (
    <div>
      <h1>Sorri Darbo</h1>

      <p>
        Digital Developer with 7+ years specializing in HTML/CSS development
        across international markets and major brands. Strong in JavaScript with
        a genuine passion for learning and constantly exploring new web
        technologies. Seeking opportunities in Front-End or HTML Development
        where I can apply my technical skills and innovative mindset to creating
        engaging digital experiences.
      </p>
    </div>
  );
}

function SkillList() {
  return (
    <div className="skill-list">
      {skills.map((skillsData) => (
        <Skill skillsX={skillsData} />
      ))}
    </div>
  );
}

function Skill({ skillsX }) {
  const skillLevel = skillsX.level;

  const emoji =
    (skillLevel === "advanced" && "💪") ||
    (skillLevel === "intermediate" && "👍") ||
    (skillLevel === "beginner" && "👶");

  return (
    <div className="skill" style={{ backgroundColor: skillsX.color }}>
      <span>{skillsX.skill}</span>
      <span>{emoji}</span>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
