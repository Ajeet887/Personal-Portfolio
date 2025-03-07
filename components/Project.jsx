import React from 'react';
import './Project.css'; // Import the CSS file

const Project = () => {
    const carouselItems = [
        {
            image: "/images/portfolio1.jpg", // Replace with your image path
            icon: "/icons/code-icon.png", // Replace with your icon path
            title: "Welcome to My Portfolio",
            description: "Hello, I'm Ajeet Prajapat",
            details: "A 2nd-year Computer Science student with a passion for coding and developing innovative solutions.",
        },
    ];
    return (
        <div className="carousel-container">
            {carouselItems.map((item, index) => (
                <div key={index} className="carousel-item flex p-2">
                    <div className="carousel-text">
                        <h1 className="carousel-index">0{index + 1}</h1>
                        <h1 className="carousel-title">Portfolio Website</h1>
                        <p className="carousel-description">A personal portfolio website to showcase my skills, projects, and experiences.</p>
                        <span className="carousel-tags">HTML, CSS, JavaScript, NextJs</span>
                    </div>
                    <div className="carousel-image-container">
                        <img src={item.image} alt="image" className="carousel-image" />
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Project;
