import React from 'react';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaPhp,
  FaLaravel,
  FaGitAlt,
  FaGithub,
  FaNodeJs
} from 'react-icons/fa';
import {
  SiTailwindcss,
  SiMysql,
  SiNextdotjs,
  SiExpress,
  SiFirebase,
  SiVite,
  SiPostgresql,
  SiPrisma,
  SiSqlite,
  SiMicropython,
  SiEspressif
} from 'react-icons/si';
import { Cpu, Database, Terminal } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const stackGroups = [
  {
    num: '01',
    category: 'Frontend',
    items: [
      { name: 'HTML5', icon: <FaHtml5 size={16} /> },
      { name: 'CSS3', icon: <FaCss3Alt size={16} /> },
      { name: 'JavaScript', icon: <FaJs size={16} /> },
      { name: 'React.js', icon: <FaReact size={16} /> },
      { name: 'Next.js', icon: <SiNextdotjs size={15} /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss size={16} /> },
      { name: 'Bootstrap', icon: <FaBootstrap size={16} /> }
    ]
  },
  {
    num: '02',
    category: 'Backend & Database',
    items: [
      { name: 'PHP', icon: <FaPhp size={17} /> },
      { name: 'Laravel', icon: <FaLaravel size={16} /> },
      { name: 'Node.js', icon: <FaNodeJs size={16} /> },
      { name: 'Express.js', icon: <SiExpress size={15} /> },
      { name: 'Prisma ORM', icon: <SiPrisma size={15} /> },
      { name: 'PostgreSQL', icon: <SiPostgresql size={16} /> },
      { name: 'Neon', icon: <Database size={15} /> },
      { name: 'MySQL', icon: <SiMysql size={17} /> },
      { name: 'SQLite', icon: <SiSqlite size={15} /> },
      { name: 'Firebase', icon: <SiFirebase size={15} /> }
    ]
  },
  {
    num: '03',
    category: 'Tools, Embedded & IoT',
    items: [
      { name: 'MicroPython', icon: <SiMicropython size={15} /> },
      { name: 'ESP32', icon: <SiEspressif size={15} /> },
      { name: 'IoT Sensors', icon: <Cpu size={15} /> },
      { name: 'Git', icon: <FaGitAlt size={16} /> },
      { name: 'GitHub', icon: <FaGithub size={16} /> },
      { name: 'Vite', icon: <SiVite size={15} /> },
      { name: 'REST API', icon: <Terminal size={15} /> }
    ]
  }
];

const Skills = () => {
  const [ref, isVisible] = useReveal();

  return (
    <section id="tech-stack" className="tech-section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <h2 className="section-heading">Tech Stack</h2>

        <div className="approach-table">
          {stackGroups.map((group) => (
            <div className="tech-row" key={group.num}>
              <span className="approach-num">{group.num}</span>
              <h3 className="approach-title">{group.category}</h3>
              <div className="tech-pill-list">
                {group.items.map((item, idx) => (
                  <div className="tech-pill" key={idx}>
                    <span className="tech-pill-icon">{item.icon}</span>
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
