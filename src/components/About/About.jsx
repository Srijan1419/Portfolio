import ReactTypingEffect from 'react-typing-effect';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/profile2.jpg';

const About = () => {
  return (
    <section
      id="about"
      className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          {/* Greeting */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>
          {/* Name */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Srijan Singh
          </h2>
          {/* Skills Heading with Typing Effect */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
            <span className="text-white">I am a </span>
            <ReactTypingEffect
              text={[
                'Business Analyst',
                'Project Manager',
                'Implementation & Product Support',
              ]}
              speed={100}
              eraseSpeed={50}
              typingDelay={500}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span className="text-[#8245ec]">{cursor}</span>
              )}
            />
          </h3>
          {/* About Me Paragraph */}
          <p className="text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed">
            B.Tech IT graduate (2026) based in Bengaluru. I turn messy business
            requirements and data into working tools. I have worked as a business
            analyst and project manager with US e-commerce clients. Open to
            implementation, business analyst, product support and entry-level
            engineering roles. Available immediately.
          </p>
          {/* Resume Button */}
          <a
            href="https://drive.google.com/file/d/YOUR_RESUME_FILE_ID/view"  // Replace YOUR_RESUME_FILE_ID with actual Google Drive file ID
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105 hover:shadow-lg"
            style={{
              background: 'linear-gradient(90deg, #8245ec, #a855f7)',
              boxShadow: '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec',
            }}
          >
            📄 DOWNLOAD CV
          </a>
          
          {/* Social Links */}
          <div className="flex justify-center md:justify-start space-x-6 mt-8">
            <a
              href="https://www.linkedin.com/in/srijan-singh-ss1419"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#8245ec] transition duration-300 text-2xl"
              title="LinkedIn"
            >
              🔗
            </a>
            <a
              href="https://github.com/Srijan1419"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#8245ec] transition duration-300 text-2xl"
              title="GitHub"
            >
              🐈
            </a>
            <a
              href="mailto:srijan1419@gmail.com"
              className="text-gray-400 hover:text-[#8245ec] transition duration-300 text-2xl"
              title="Email"
            >
              📧
            </a>
          </div>
          
        </div>
        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <Tilt
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-purple-700 rounded-full"
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img
              src={profileImage}
              alt="Srijan Singh"
              className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;
