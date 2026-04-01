import React from 'react';
import './Home.css';
import hero from '../assets/Images/hero-bg.jpg';
import john  from '../assets/Images/john-doe-about.jpg';


const Home = () => {
    return (
        <>
            <div className="home">
                <img src={hero} alt="Hero" className="hero-image" />                   
            </div>
            <div className="about">
                <h2>About Me</h2>
                <img src={john} alt="John Doe" className="john-image" />
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc efficitur efficitur. Sed at ligula a enim efficitur commodo.
                   Curabitur ac odio id metus fermentum bibendum. Nulla facilisi. Donec ut velit a nisl convallis tincidunt. Proin in felis sed nisi efficitur convallis. Maecenas ac nunc nec ipsum varius tincidunt.</p>
            </div>
        </>
    );
};


export default Home;              

