

import React from 'react';
import './MainContent.css';


import Subjects from '../context/Subjects.json';
import Objects from '../context/Objects.json';

const MainContent = () => {
   
    const courseDescription = Subjects.length > 0 ? Subjects[0].description : '';

   
    const courseSubjects = Subjects;
    const targetObjects = Objects;

    return (
        <main className="main-container">
          
            <div className="banner-section">
               
                <img src="image/banner.jpg" alt="FPT Aptech Banner" className="banner-image" />
            </div>

           
            <section className="target-audience-section">
                <h2 className="section-title">SHOULD WHO LEARN PROGRAMMING IN FPT APTECH?</h2>
                <div className="cards-container">
                    {targetObjects.map((item) => (
                        <div key={item.id} className="audience-card">
                            <img src={item.image} alt={item.title} className="card-image" />
                            <h3 className="card-title">{item.title}</h3>
                            <p className="card-description">{item.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            
            <section className="course-program-section">
                <h2 className="section-title">WHAT IS THE COURSE PROGRAM?</h2>
                <div className="logos-container">
                    {courseSubjects.map((subject) => (
                        <div key={subject.id} className="logo-wrapper">
                                <img src={subject.image} alt={subject.subject} className="program-logo" />
                        </div>
                    ))}
                    
                    <div className="logo-wrapper">
                         <img src="image/python.png" alt="Python" className="program-logo" />
                    </div>
                     <div className="logo-wrapper">
                         <img src="image/power.png" alt="Power" className="program-logo" />
                    </div>
                </div>
                <p className="course-description">
                    {courseDescription}
                </p>
            </section>
        </main>
    );
};

export default MainContent;