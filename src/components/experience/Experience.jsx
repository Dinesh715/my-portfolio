import React from 'react';
import { BsFillPatchCheckFill } from 'react-icons/bs';
import { motion } from 'framer-motion';
import './experience.css';

const experienceData = [
  {
    title: 'Pandemic Prediction',
    skills: ['DBSCAN Algorithm', 'Geospatial Data Analysis', 'Contact Tracing Prediction', 'Python (Pandas, NumPy, Matplotlib)', 'Folium, TensorFlow'],
  },
  {
    title: 'Demand Forecasting',
    skills: ['EfficientNet Model', 'Deep Learning (CNN)', 'Medical Image Processing', 'Model Training & Evaluation', 'Python (TensorFlow, Keras)'],
  },
  {
    title: 'SquareFoot AI',
    skills: ['Real Estate Price Prediction' ,'Regression Models (Linear, Random Forest, XGBoost)' , 'Data Cleaning & Feature Engineering' , 'Visualization (Matplotlib, Seaborn, Power BI)' , 'Python (Scikit-learn, Pandas, NumPy)'],
  },
  {
    title: 'Oyo Analytics',
    skills: ['Data Analysis & Visualization', 'Customer Behavior Insights', 'SQL Queries & Joins', 'Power BI Dashboards', 'Business Intelligence Reports'],
  },
];

const Experience = () => {
  return (
    <section id="experience">
      <h5>My Tech Toolbox</h5>
      <h2>Skills & Tools</h2>
      <div className="container experience__container">
        {experienceData.map((section, index) => (
          <motion.div
            key={section.title}
            className="experience__category"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6, type: 'spring' }}
            viewport={{ once: true }}
          >
            <h3>{section.title}</h3>
            <div className="experience__content">
              {section.skills.map((skill) => (
                <article key={skill} className="experience__details">
                  <BsFillPatchCheckFill className="experience__details-icon" />
                  <h4>{skill}</h4>
                </article>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
