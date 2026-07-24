import "./App.css";
import profile from "./assets/soumya.png";
function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <h2 className="logo">Soumya.</h2>

        <div className="navLinks">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="heroImage">
  <img
    src={profile}
    alt="Aluru Lakshmi Soumya"
    className="profileImage"
  />
</div>
        <div className="heroContent">
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>
          <h2>Hello, I'm</h2>
          <h1>
            <span>Aluru Lakshmi Soumya</span>
          </h1>
          <h2>Computer Science Undergraduate</h2>

          <p className="description">
            I enjoy building practical applications using Java, Spring Boot,
            Python, MySQL and modern web technologies.
          </p>

          <div className="heroButtons">
            <a href="#projects" className="primaryButton">
              View My Projects
            </a>

            <a href="#contact" className="secondaryButton">
              Contact Me
            </a>
          </div>
        </div>

        <div className="heroVisual">
          <div className="codeCard">
            <div className="cardTop">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <pre>
{`class Developer {
  name = "Soumya";
  skills = [
    "Java",
    "Spring Boot",
    "Python",
    "MySQL"
  ];

  build() {
    return "Real-world solutions";
  }
}`}
            </pre>
          </div>
        </div>
      </section>
      <section className="about" id="about">
  <div className="sectionHeading">
    <p>GET TO KNOW ME</p>
    <h2>About Me</h2>
  </div>

  <div className="aboutContent">
    <div className="aboutText">
      <p>
        I am Aluru Lakshmi Soumya, a Computer Science Engineering student
        passionate about software development, cloud computing, and building
        practical applications.
      </p>

      <p>
        I enjoy working with Java, Spring Boot, Python, MySQL, and modern web
        technologies. I am continuously improving my technical skills by
        creating projects that solve real-world problems.
      </p>
    </div>

    <div className="aboutDetails">
      <div>
        <span>Name</span>
        <p>Aluru Lakshmi Soumya</p>
      </div>

      <div>
        <span>Education</span>
        <p>Integrated M.Tech in Computer Science Engineering</p>
      </div>

      <div>
        <span>University</span>
        <p>VIT-AP University</p>
      </div>

      <div>
        <span>Interests</span>
        <p>Software Development, Cloud Computing, Machine Learning</p>
      </div>
    </div>
  </div>
</section>
<section className="education" id="education">
  <div className="sectionHeading">
    <p>MY ACADEMIC JOURNEY</p>
    <h2>Education</h2>
  </div>

  <div className="educationTimeline">
    <div className="timelineItem">
      <div className="timelineDot"></div>

      <div className="educationCard">
        <span className="educationYear">2023 – Present</span>
        <h3>Integrated M.Tech in Computer Science Engineering</h3>
        <h4>VIT-AP University (In Collaboration with Virtusa)</h4>
        <p>
          Currently pursuing an Integrated M.Tech in COmputer Science Engineering, 
          focusing on software Development, Cloud Computing, Machine Learning, 
          Web Technologies and Enterprise Application Development. 
        </p>
        <div className="educationScore">
          Current CGPA: <strong>8.5</strong>
        </div>
      </div>
    </div>

    <div className="timelineItem">
      <div className="timelineDot"></div>

      <div className="educationCard">
        <span className="educationYear">March 2023</span>
        <h3>Intermediate Education</h3>
        <h4>
          Narayana Junior College, Chandragiri
        </h4>
        <p>
          College Code: 09407
        </p>
        <p>
          Board of Intermediate Education, Andhra Pradesh,
          Tadepalli, Guntur.
        </p>
        <div className="educationScore">
          Percentage: <strong>95.6%</strong>
        </div>
      </div>
    </div>

    <div className="timelineItem">
      <div className="timelineDot"></div>

      <div className="educationCard">
        <span className="educationYear">June 2021</span>
        <h3>Secondary School Certificate</h3>
        <h4>
          MGM English Medium High School, Srikalahasti
        </h4>
        <p>
          Chittoor District, Andhra Pradesh
        </p>
        <p>
          Board of Secondary Education, Andhra Pradesh, India.
        </p>
        <div className="educationScore">
          Percentage: <strong>100%</strong>
        </div>
      </div>
    </div>
  </div>
</section>
<section className="skills" id="skills">
  <div className="sectionHeading">
    <p>WHAT I WORK WITH</p>
    <h2>Technical Skills</h2>
  </div>

  <div className="skillsGrid">
    <div className="skillCard">
      <h3>Java</h3>
      <p>Object-oriented programming and backend development.</p>
    </div>

    <div className="skillCard">
      <h3>Spring Boot</h3>
      <p>Building web applications, REST APIs, and enterprise applications.</p>
    </div>

    <div className="skillCard">
      <h3>Python</h3>
      <p>Programming, data processing, machine learning, and image analysis.</p>
    </div>

    <div className="skillCard">
      <h3>MySQL</h3>
      <p>Database design, SQL queries, and application integration.</p>
    </div>

    <div className="skillCard">
      <h3>HTML & CSS</h3>
      <p>Creating responsive and visually appealing web interfaces.</p>
    </div>

    <div className="skillCard">
      <h3>JavaScript</h3>
      <p>Adding interactivity and dynamic behaviour to websites.</p>
    </div>

    <div className="skillCard">
      <h3>React</h3>
      <p>Building reusable components and modern frontend applications.</p>
    </div>

    <div className="skillCard">
      <h3>Cloud & DevOps</h3>
      <p>Basic knowledge of AWS, Jenkins, Maven, Git, and deployment workflows.</p>
    </div>
  </div>
</section>
<section className="projects" id="projects">
  <div className="sectionHeading">
    <p>MY WORK</p>
    <h2>Featured Projects</h2>
  </div>

  <div className="projectsGrid">
    <div className="projectCard">
      <div className="projectTop">
        <span className="projectNumber">01</span>
        <span className="projectStatus completed">Completed</span>
      </div>

      <h3>Digital Lost & Found Portal</h3>

      <p>
        A web-based platform that allows users to report lost and found items,
        submit claims, receive notifications, and provide feedback. The system
        also includes separate user and administrator dashboards.
      </p>

      <div className="techStack">
        <span>Java</span>
        <span>Spring Boot</span>
        <span>MySQL</span>
        <span>Thymeleaf</span>
      </div>
    </div>

    <div className="projectCard">
      <div className="projectTop">
        <span className="projectNumber">02</span>
        <span className="projectStatus completed">Completed</span>
      </div>

      <h3>Movie Review Web Application</h3>

      <p>
        A web application where users can add movie reviews and ratings,
        explore all submitted movies, and view the top-rated movies through a
        simple and responsive interface.
      </p>

      <div className="techStack">
        <span>Java</span>
        <span>Spring Boot</span>
        <span>JPA</span>
        <span>MySQL</span>
      </div>
    </div>

    <div className="projectCard">
      <div className="projectTop">
        <span className="projectNumber">03</span>
        <span className="projectStatus completed">Completed</span>
      </div>

      <h3>Diabetic Retinopathy Detection</h3>

      <p>
        A deep learning application developed to classify retinal images into
        different stages of diabetic retinopathy using image preprocessing and
        Convolutional Neural Networks.
      </p>

      <div className="techStack">
        <span>Python</span>
        <span>TensorFlow</span>
        <span>CNN</span>
        <span>Deep Learning</span>
      </div>
    </div>

    <div className="projectCard">
      <div className="projectTop">
        <span className="projectNumber">04</span>
        <span className="projectStatus completed">Completed</span>
      </div>

      <h3>Cloud-Based Smart Expense Tracker</h3>

      <p>
        A cloud-enabled expense management system that helps users record
        income and expenses, organize transactions, monitor spending, and
        securely access financial information.
      </p>

      <div className="techStack">
        <span>Cloud</span>
        <span>Java</span>
        <span>Spring Boot</span>
        <span>MySQL</span>
      </div>
    </div>

    <div className="projectCard">
      <div className="projectTop">
        <span className="projectNumber">05</span>
        <span className="projectStatus progress">In Progress</span>
      </div>

      <h3>Mock Online Examination Portal</h3>

      <p>
        An online assessment platform designed for timed mock examinations,
        question navigation, automatic evaluation, score generation, and
        student performance tracking.
      </p>

      <div className="techStack">
        <span>React</span>
        <span>Spring Boot</span>
        <span>MySQL</span>
        <span>REST API</span>
      </div>
    </div>
  </div>
</section>
<section className="achievements" id="achievements">
  <div className="sectionHeading">
    <p>HIGHLIGHTS</p>
    <h2>Achievements</h2>
  </div>

  <div className="achievementGrid">
    <div className="achievementCard">
      <h3>8.5 CGPA</h3>
      <p>Current CGPA in Integrated M.Tech (CSE) at VIT-AP University.</p>
    </div>

    <div className="achievementCard">
      <h3>100% in SSC</h3>
      <p>Secured a perfect score in the Secondary School Certificate examination.</p>
    </div>

    <div className="achievementCard">
      <h3>95.6% in Intermediate</h3>
      <p>Graduated with distinction from Narayana Junior College.</p>
    </div>

    <div className="achievementCard">
      <h3>5 Major Projects</h3>
      <p>Completed projects in AI, Spring Boot, cloud technologies, and web development.</p>
    </div>
  </div>
</section>
<section className="contact" id="contact">
  <div className="sectionHeading">
    <p>LET'S CONNECT</p>
    <h2>Contact Me</h2>
  </div>

  <div className="contactContainer">
    <div className="contactText">
  <h3>Let's Build Something Amazing Together!</h3>

  <p>
    I am an Integrated M.Tech Computer Science student at VIT-AP University,
    passionate about software development, cloud computing, full-stack web
    development, and artificial intelligence.
  </p>

  <p>
    If you're interested in collaborating, discussing opportunities, or simply
    connecting, feel free to reach out through any of the platforms alongside.
  </p>
</div>

    <div className="contactLinks">

  <a
    href="https://github.com/alurusoumya"
    target="_blank"
    rel="noopener noreferrer"
    className="contactCard"
  >
    <h3>💻 GitHub</h3>
    <p>github.com/alurusoumya</p>
  </a>

  <a
    href="https://www.linkedin.com/in/soumya-aluru-42b617303/"
    target="_blank"
    rel="noopener noreferrer"
    className="contactCard"
  >
    <h3>💼 LinkedIn</h3>
    <p>linkedin.com/in/soumya-aluru-42b617303</p>
  </a>

  <a
    href="mailto:alurusoumya18@gmail.com"
    className="contactCard"
  >
    <h3>📧 Email</h3>
    <p>alurusoumya18@gmail.com</p>
  </a>

</div>
  </div>
</section>
<footer className="footer">
  <div className="footerContent">
    <div>
      <h3>Aluru Lakshmi Soumya</h3>
      <p>Integrated M.Tech CSE Student | Software Developer</p>
    </div>

    <div className="footerLinks">
      <a href="#about">About</a>
      <a href="#education">Education</a>
      <a href="#skills">Skills</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </div>
  </div>

  <div className="footerBottom">
    <p>© 2026 Aluru Lakshmi Soumya. All rights reserved.</p>
  </div>
</footer>
    </div>
  );
}

export default App;