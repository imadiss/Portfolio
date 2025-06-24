import React from 'react'
import './Skills.css'


const Skills = () => {
  return (
    <section id='Skills' className='SkillsScetion'>
        <h5 className='skills-title'>Skills</h5>
        <div className="skills">
            <div className="Domain">
                <h5>Data Science & Machine Learning</h5>
                <div className="skill">
                    <p>Pandas / NumPy</p>
                    <hr style={{width: "50%"}}/>
                </div>
                <div className="skill">
                    <p>Scikit-learn</p>
                    <hr style={{width: "40%"}}/>
                </div>
                <div className="skill">
                    <p>Matplotlib / Seaborn</p>
                    <hr style={{width: "45%"}}/>
                </div>
            </div>

            <div className="Domain">
                <h5>Web Development</h5>
                <div className="skill">
                    <p>HTML / CSS</p>
                    <hr style={{width: "50%"}}/>
                </div>
                <div className="skill">
                    <p>React JS</p>
                    <hr style={{width: "40%"}}/>
                </div>
                <div className="skill">
                    <p>Django</p>
                    <hr style={{width: "45%"}}/>
                </div>
                <div className="skill">
                    <p>Laravel</p>
                    <hr style={{width: "40%"}}/>
                </div>
            </div>

            <div className="Domain">
                <h5>Programming Languages</h5>
                <div className="skill">
                    <p>Python</p>
                    <hr style={{width: "50%"}}/>
                </div>
                <div className="skill">
                    <p>JavaScript</p>
                    <hr style={{width: "35%"}}/>
                </div>
                <div className="skill">
                    <p>Php</p>
                    <hr style={{width: "40%"}}/>
                </div>
                <div className="skill">
                    <p>C</p>
                    <hr style={{width: "50%"}}/>
                </div>
                <div className="skill">
                    <p>Java</p>
                    <hr style={{width: "40%"}}/>
                </div>
            </div>
            <div className="Domain">
                <h5>Tools</h5>
                <div className="skill">
                    <p>Linux</p>
                    <hr style={{width: "40%"}}/>
                </div>
                <div className="skill">
                    <p>Git / Github</p>
                    <hr style={{width: "50%"}}/>
                </div>
            </div>
            <div className="Domain">
                <h5>Databases</h5>
                <div className="skill">
                    <p>MySQL</p>
                    <hr style={{width: "40%"}}/>
                </div>
                <div className="skill">
                    <p>PostgreSQL</p>
                    <hr style={{width: "30%"}}/>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Skills
