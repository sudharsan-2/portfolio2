import "./About.css";
import profileImg from "../assets/dinesh.jpg";

const About = () => {
  return (
    <div className="about-container">
      <div className="about-image">
        <img src={profileImg} alt="Sudharsan" />
      </div>

      <div className="about-content">
        <h2>About Me</h2>

        <p>
          I am <strong>Dinesh</strong> , <strong>Technical Support / Software Engineer </strong>
          with hands-on experience in system support, troubleshooting, and technical operations.
        </p>

        <p>
          I have worked as a <strong>Technical Support Engineer</strong>, where I was responsible for
          diagnosing hardware and software issues, installing and configuring systems, and ensuring
          smooth day-to-day technical operations.
        </p>

        <p>
          My skill set includes strong <strong>problem-solving</strong>, effective communication,
          teamwork, and a solid understanding of <strong>operating systems, networking basics,
          and programming fundamentals</strong>. I am continuously improving my knowledge in
          software development and modern technologies.
        </p>

        <p>
          I am seeking an opportunity to grow as a technical professional, contribute to real-world
          projects, and work with experienced teams to build reliable and efficient solutions.
        </p>
      </div>
    </div>
  );
};

export default About;
