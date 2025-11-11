import { STUDENT_DATA } from "../configs/students";
import boy from "../assets/boy.png";
import girl from "../assets/girl.png";
import "./Home.css";

function Home() {
  return (
    <div>
      <h1>Students</h1>

      <div className="students-container">
        {STUDENT_DATA.map((student, index) => {
          const { name, email, city, gender } = student;

          return (
            <div className="student-card" key={index}>
              <h1 className="student-name">{name}</h1>

              <p className="student-info">📧 {email}</p>
              <p className="student-info">🏙️ {city}</p>

              <img
                src={gender === "female" ? girl : boy}
                className="student-gender"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Home;

