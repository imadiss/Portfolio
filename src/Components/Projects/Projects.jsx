import React from 'react'
import './Projects.css'
import python from '../../assets/images/python.png'
import C from '../../assets/images/C.png'
import javafx from '../../assets/images/javafx.png'
import mysql from '../../assets/images/mysql.png'
import sklearn from '../../assets/images/sklearn.png'
import django from '../../assets/images/django.png'
import pgsql from '../../assets/images/pgsql.png'
import html from '../../assets/images/HTML.png'
import css from '../../assets/images/CSS.png'
import js from '../../assets/images/js.png'
import pandas from '../../assets/images/pandas.png'
import react from '../../assets/images/react.png'

function Projects() {
  return (
    <section id='Projects' className='Projects'>
        <h5 className='Projects-title'>Projects</h5>
        <div className="Projects-items">
            <div className="item">
                <h5>Image Processing</h5>
                <p>Utilized Python and the Matplotlib library to perform digital image manipulation. Key techniques included grayscale conversion, luminosity and contrast adjustment, and image rotation. Strengthened proficiency in Python programming and foundational image processing concepts.</p>
                <div className="logos">    
                    <img src={python} alt="" />
                </div>
            </div>
            <div className="item">
                <h5>Football Match Ticket Reservation</h5>
                <p>Developed a dynamic web application using Django and MySQL, enabling users to reserve, cancel, and view match tickets. Integrated features for browsing team classifications, upcoming matches, match history, and player details. Strengthened skills in full-stack web development, database management, and building user-friendly, data-driven systems.</p>
                <div className="logos">   
                    <img src={django} alt="" />
                    <img src={mysql} alt="" />
                    <img src={html} alt="" />
                    <img src={css} alt="" />
                    <img src={js} alt="" />
                </div>
            </div>
            <div className="item">
                <h5>Sentiment Analysis Model</h5>
                <p>Built a Django-based web application to classify text sentiment as positive, negative, or neutral using machine learning. Trained models with Scikit-learn and applied TF-IDF for text vectorization. Demonstrated expertise in natural language processing, model deployment, and full-stack web development, enabling users to analyze sentiment in real time.</p>
                <div className='logos'>
                    <img src={django} alt="" />
                    <img src={pandas} alt="" />
                    <img src={sklearn} alt="" />
                    <img src={pgsql} alt="" />
                    <img src={html} alt="" />
                    <img src={css} alt="" />
                    <img src={js} alt="" />
                </div>
            </div>
            <div className="item">
                <h5>Sales Management</h5>
                <p>Designed and developed a desktop application using JavaFX for managing sales operations. Implemented features such as adding and deleting records, performing searches, generating sales statistics, exporting reports to PDF, and reading data from CSV files. This project strengthened my object-oriented programming skills and enhanced my experience with GUI development and file I/O in Java.</p>
                <div className="logos">   
                    <img src={javafx} alt="" />
                </div>
            </div>
            <div className="item">
                <h5>Toxic Text Analyzer</h5>
                <p>Built a Django-based web application to detect toxic comments and classify them into multiple categories such as toxic, obscene, insult, threat, and identity hate. Leveraged Scikit-learn and CatBoost for multi-label classification, using the all-MiniLM-L12-v2 transformer for high-quality text embeddings. Demonstrated strong skills in natural language processing, model evaluation, and full-stack web development.</p>
                <div className='logos'>
                    <img src={django} alt="" />
                    <img src={pandas} alt="" />
                    <img src={sklearn} alt="" />
                    <img src={html} alt="" />
                    <img src={css} alt="" />
                    <img src={js} alt="" />
                </div>
            </div>
        </div>
    </section>
  )
}

export default Projects
