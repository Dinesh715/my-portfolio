import "./intro.css";

import { FaAward } from "react-icons/fa";
import React from "react";
import { VscFolderLibrary } from "react-icons/vsc";

// Image as external link
const img = "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3ZmIwMWs1cTdkMnNxcXlldGp5OHFydzBrYmRhbHpydzVycjlybTE5dSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/HscDLzkO8EOTmgkhQP/giphy.gif";

const Intro = () => {
  return (
    <section id="about">
      <h5>Get to know</h5>
      <h2>About Me</h2>
      <div className="container about__container">
        <div className="about__me">
          <div className="about__me-image">
            <img src={img} alt="Kalaicharan M" />
          </div>
        </div>
        <div className="about__content">
          <div className="about__cards">
            <article className="about__card">
              <FaAward className="about__icon" />
              <h5>Experience</h5>
              <small>Fresher (Project-Driven)</small>
            </article>
            <article className="about__card">
              <VscFolderLibrary className="about__icon" />
              <h5>
                <a className="projects-link" href="https://github.com/Dinesh715?tab=repositories" target="_blank" rel="noopener noreferrer">
                  Projects
                </a>
              </h5>
              <small>10+ Completed Projects</small>
            </article>
          </div>
          <p>
            <b>AI & Data Science Engineer | Generative AI Enthusiast | Python Developer 🤖</b><br /><br />
            Passionate about building AI solutions that address real-world challenges using Machine Learning, Deep Learning, and Generative AI. Skilled in Python, SQL, TensorFlow, Keras, and Power BI with project experience in Pandemic Prediction (outbreak tracking and clustering), Demand Forecasting (trend prediction), Square Foot AI (real estate price optimization), and OYO Data Analytics (customer behavior and pricing insights). Strong foundation in data preprocessing, model evaluation, and visualization, with a focus on delivering AI-powered insights that drive business value.
          </p>
          <a href="#contact" className="btn btn-primary">
            Let's Talk
          </a>
        </div>
      </div>
    </section>
  );
};

export default Intro;
