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
import tensorflow from '../../assets/images/tensorflow.png'
import opencv from '../../assets/images/opencv.png'
import spring from '../../assets/images/spring.png'
import fastapi from '../../assets/images/fastapi.png'
import mui from '../../assets/images/MUI.png'
import react from '../../assets/images/react.png'
import spark from '../../assets/images/spark.png'
import delta from '../../assets/images/delta.png'
import powerbi from '../../assets/images/powerbi.png'
import pytorch from '../../assets/images/pytorch.png'
import huggingface from '../../assets/images/huggingface.png'
import hadoop from '../../assets/images/hadoop.png'


function Projects() {
  return (
    <section id='Projects' className='Projects'>
      <h5 className='Projects-title'>Projects</h5>

      <div className="Projects-items">

        <div className="item">
          <h5>Image Processing</h5>
          <p>
            Utilized Python and the Matplotlib library to perform digital image manipulation. Key techniques included grayscale conversion, luminosity and contrast adjustment, and image rotation.
          </p>
          <div className="logos">
            <img src={python} alt="Python" title="Python" />
          </div>
        </div>

        <div className="item">
          <h5>Football Match Ticket Reservation</h5>
          <p>
            Developed a dynamic web application using Django and MySQL, enabling users to reserve, cancel, and view match tickets.
          </p>
          <div className="logos">
            <img src={django} alt="Django" title="Django" />
            <img src={mysql} alt="MySQL" title="MySQL" />
            <img src={html} alt="HTML" title="HTML" />
            <img src={css} alt="CSS" title="CSS" />
            <img src={js} alt="JavaScript" title="JavaScript" />
          </div>
        </div>

        <div className="item">
          <h5>Sentiment Analysis Model</h5>
          <p>
            Built a Django-based web application to classify text sentiment using machine learning with TF-IDF and Scikit-learn.
          </p>
          <div className='logos'>
            <img src={django} alt="Django" title="Django" />
            <img src={pandas} alt="Pandas" title="Pandas" />
            <img src={sklearn} alt="Scikit-learn" title="Scikit-learn" />
            <img src={pgsql} alt="PostgreSQL" title="PostgreSQL" />
            <img src={html} alt="HTML" title="HTML" />
            <img src={css} alt="CSS" title="CSS" />
            <img src={js} alt="JavaScript" title="JavaScript" />
          </div>
        </div>

        <div className="item">
          <h5>Sales Management</h5>
          <p>
            Desktop application using JavaFX for managing sales, generating statistics, and exporting reports.
          </p>
          <div className="logos">
            <img src={javafx} alt="JavaFX" title="JavaFX" />
          </div>
        </div>

        <div className="item">
          <h5>Toxic Text Analyzer</h5>
          <p>
            Django web app to detect and classify toxic comments using ML and transformer embeddings.
          </p>
          <div className='logos'>
            <img src={django} alt="Django" title="Django" />
            <img src={pandas} alt="Pandas" title="Pandas" />
            <img src={sklearn} alt="Scikit-learn" title="Scikit-learn" />
            <img src={html} alt="HTML" title="HTML" />
            <img src={css} alt="CSS" title="CSS" />
            <img src={js} alt="JavaScript" title="JavaScript" />
          </div>
        </div>

        <div className="item">
          <h5>Age & Gender Detection (CNN)</h5>
          <p>
            Deep learning computer vision system predicting age group and gender from facial images using CNNs and TensorFlow.
          </p>
          <div className="logos">
            <img src={python} alt="Python" title="Python" />
            <img src={pandas} alt="Pandas" title="Pandas" />
            <img src={opencv} alt="OpenCV" title="OpenCV" />
            <img src={tensorflow} alt="TensorFlow" title="TensorFlow" />
          </div>
        </div>

      

      <div className="item">
        <h5>AI-Powered Sales Management Platform</h5>
        <p>
            Designed and developed a full-stack sales management platform combining enterprise backend development with AI services. Built the core business system using Spring Boot to manage products, transactions, and sales operations. Developed AI microservices with FastAPI to power semantic product search and best-seller prediction using machine learning. Created interactive dashboards and analytics visualizations with React and MUI. This project demonstrates expertise in backend architecture, microservices, AI integration, and data-driven decision systems.
        </p>
        <div className="logos">
            <img src={spring} alt="Spring Boot" title="Spring Boot" />
            <img src={fastapi} alt="FastAPI" title="FastAPI" />
            <img src={react} alt="React" title="React" />
            <img src={mui} alt="Material UI" title="Material UI" />
            <img src={mysql} alt="MySQL" title="MySQL" />
            <img src={python} alt="Python" title="Python" />
        </div>
       </div>

       <div className="item">
        <h5>Industrial IoT Data Lakehouse (Big Data Engineering)</h5>
        <p>
            Built a Big Data Lakehouse system simulating real-time industrial IoT sensor streams. Developed Python-based simulators generating continuous JSON data for temperature, vibration, and pressure sensors. Designed a PySpark pipeline to ingest raw Data Lake files, validate and transform semi-structured data, and store it in an optimized Delta Lake architecture partitioned by site and sensor type. Performed large-scale analytics using Spark SQL to compute operational KPIs such as anomaly alerts, vibration variability, and hourly pressure trends. Created interactive decision dashboards in Power BI to support industrial monitoring and data-driven maintenance.
        </p>
        <div className="logos">
            <img src={python} alt="Python" title="Python" />
            <img src={spark} alt="Apache Spark" title="Apache Spark" />
            <img src={delta} alt="Delta Lake" title="Delta Lake" />
            <img src={powerbi} alt="Power BI" title="Power BI" />
        </div>
       </div>

       <div className="item">
        <h5>Masked / Unmasked Face Detection (CBAM CNN)</h5>
        <p>
          Built a face recognition system using a CNN architecture designed from scratch in PyTorch, enhanced with CBAM (Convolutional Block Attention Module) to improve feature extraction by focusing on the most informative spatial and channel regions. The model generates discriminative embeddings for identity recognition from an enrolled dataset and performs classification between masked and unmasked faces under real-world conditions.
        </p>
        <div className="logos">
          <img src={python} alt="Python" title="Python" />
          <img src={pytorch} alt="PyTorch" title="PyTorch" />
          <img src={opencv} alt="OpenCV" title="OpenCV" />
        </div>
      </div>

        <div className="item">
          <h5>Darija Text Summarization</h5>
          <p>
            Developed an NLP pipeline for automatic text summarization in Darija by collecting and cleaning raw data through web scraping and preprocessing techniques. Fine-tuned Transformer-based models from Hugging Face to generate coherent and context-aware summaries in Moroccan dialect, improving performance through experimentation on tokenization strategies, dataset balancing, and model optimization.
          </p>
          <div className="logos">
            <img src={python} alt="Python" title="Python" />
            <img src={huggingface} alt="Hugging Face" title="Hugging Face" />
            <img src={pytorch} alt="PyTorch" title="PyTorch" />
          </div>
        </div>

        <div className="item">
          <h5>Hadoop Cluster Data Processing (Distributed Big Data System)</h5>
          <p>
            Designed and deployed a Hadoop cluster composed of one master node and two slave nodes to process large-scale datasets in a distributed environment. Implemented MapReduce-based data processing workflows to extract statistical insights from large files, followed by aggregation and transformation steps. Performed analytical processing to generate KPIs and built visual dashboards for data interpretation and decision-making.
          </p>
          <div className="logos">
            <img src={hadoop} alt="Hadoop" title="Hadoop" />
            <img src={python} alt="Python" title="Python" />
            <img src={powerbi} alt="Power BI" title="Power BI" />
          </div>
        </div>
        
       </div>


    </section>
  )
}

export default Projects
