import Card from "./assets/Card";

function App() {
  const users = [
    {
      username: "muhammad_ali",
      profession: "Software Engineer",
      skills: ["JavaScript", "React", "Node.js", "Express", "MongoDB"],
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      username: "fatima_khan",
      profession: "AI Engineer",
      skills: [
        "Python",
        "Machine Learning",
        "Deep Learning",
        "TensorFlow",
        "PyTorch",
      ],
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      username: "ahmed_rizwan",
      profession: "Data Scientist",
      skills: ["Data Analysis", "Pandas", "NumPy", "Data Visualization", "SQL"],
      image: "https://randomuser.me/api/portraits/men/27.jpg",
    },
    {
      username: "sana_fatima",
      profession: "Mobile App Developer",
      skills: ["Flutter", "Dart", "Firebase", "REST APIs", "UI/UX Design"],
      image: "https://randomuser.me/api/portraits/women/12.jpg",
    },
    {
      username: "hamza_akram",
      profession: "Frontend Developer",
      skills: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
      image: "https://randomuser.me/api/portraits/men/5.jpg",
    },
    {
      username: "zainab_shaikh",
      profession: "Backend Developer",
      skills: [
        "Node.js",
        "Express",
        "PostgreSQL",
        "REST APIs",
        "Authentication",
      ],
      image: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      username: "bilal_hassan",
      profession: "DevOps Engineer",
      skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Linux"],
      image: "https://randomuser.me/api/portraits/men/14.jpg",
    },
    {
      username: "aisha_tariq",
      profession: "Data Analyst",
      skills: ["Excel", "Power BI", "SQL", "Data Cleaning", "Visualization"],
      image: "https://randomuser.me/api/portraits/women/3.jpg",
    },
    {
      username: "usman_malik",
      profession: "Cloud Engineer",
      skills: ["Azure", "AWS", "Linux", "Networking", "Virtualization"],
      image: "https://randomuser.me/api/portraits/men/49.jpg",
    },
    {
      username: "hiba_nasir",
      profession: "Full Stack Developer",
      skills: ["MERN Stack", "TypeScript", "RESTful APIs", "Git", "Testing"],
      image: "https://randomuser.me/api/portraits/women/55.jpg",
    },
  ];
  return (
    <>
      <div className="parent">
        {users.map((user, idx) => (
          <Card
            key={idx}
            username={user.username}
            profession={user.profession}
            skills={user.skills}
            image={user.image}
          />
        ))}
      </div>
    </>
  );
}

export default App;
