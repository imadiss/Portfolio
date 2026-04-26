import React from 'react'
import './Skills.css'
import { Brain, Database, Server, Palette, HardDrive, Wrench, Code2 } from 'lucide-react'

const Skills = () => {
  const skillsData = [
    {
      category: "Data Science & AI",
      icon: Brain,
      skills: ["Pandas / NumPy", "Scikit-learn", "TensorFlow / CNNs", "NLP", "LangChain", "Transformers", "Fine tuning"],
      color: "#FF6B6B"
    },
    {
      category: "Data Engineering & Big Data",
      icon: Database,
      skills: ["PySpark", "Delta Lake / Lakehouse", "ETL Pipelines", "Data Warehousing", "Hadoop"],
      color: "#4ECDC4"
    },
    {
      category: "Backend Development",
      icon: Server,
      skills: ["Spring Boot", "Spring MVC", "Django", "FastAPI", "Laravel", "Web Servlets", "EJB", "Node.js", "Express.js"],
      color: "#95E1D3"
    },
    {
      category: "Frontend",
      icon: Palette,
      skills: ["React JS", "Material UI (MUI)", "Angular JS", "HTML / CSS / JS", "Bootstrap", "Tailwind CSS", "JSP", "JSF"],
      color: "#F38181"
    },
    {
      category: "Databases",
      icon: HardDrive,
      skills: ["MySQL", "PostgreSQL", "MongoDB", "Vector DB (Chroma)"],
      color: "#AA96DA"
    },
    {
      category: "Tools & Platforms",
      icon: Wrench,
      skills: ["Git / GitHub", "Linux", "Power BI", "Docker", "Cloud (AWS/GCP/Azure)"],
      color: "#FCBAD3"
    },
    {
      category: "Programming Languages",
      icon: Code2,
      skills: ["Python", "Java", "JavaScript", "C", "PHP"],
      color: "#00BFFF"
    }
  ];

  return (
    <section id='Skills' className='skills-section'>
      <h2 className='skills-title'>Skills & Expertise</h2>
      
      <div className='skills-grid'>
        {skillsData.map((domain, index) => (
          <div 
            key={index} 
            className='skill-card'
            style={{animationDelay: `${index * 0.1}s`}}
          >
            <div className='card-header'>
              <domain.icon className='category-icon' size={32} strokeWidth={2} />
              <h3 className='category-title'>{domain.category}</h3>
            </div>
            
            <div className='skills-list'>
              {domain.skills.map((skill, idx) => (
                <span 
                  key={idx} 
                  className='skill-tag'
                  style={{
                    backgroundColor: `${domain.color}20`,
                    borderColor: domain.color,
                    animationDelay: `${(index * 0.1) + (idx * 0.05)}s`
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills