import React from 'react';

export default function About(props) {
  const myStyle = {
    color: props.mode === 'dark' ? 'white' : 'black',
    backgroundColor: props.mode === 'dark' ? 'grey' : 'white',
    border: '1px solid',
    borderColor: props.mode === 'dark' ? 'white' : 'black',
  };

  return (
    <div className="container" style={myStyle}>
      <h1 className='my-2'>About Us</h1>
      <div className="accordion" id="accordionExample">

        {/* Accordion Item 1 */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne">
              <strong>About TextUtils</strong>
            </button>
          </h2>
          <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
            <div className="accordion-body" style={myStyle}>
              TextUtils is a simple yet powerful text transformation tool designed to help users clean,
              format, and analyze their text instantly. From converting cases to removing extra 
              spaces, it provides quick solutions for everyday writing and coding needs.
            </div>
          </div>
        </div>

        {/* Accordion Item 2 */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo">
              <strong>About the Developer / Creator</strong>
            </button>
          </h2>
          <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
            <div className="accordion-body" style={myStyle}>
              TextUtils is created by a passionate IT student who loves building practical tools that make daily tasks easier.
              With an interest in frontend development and clean UI design, this project reflects the 
              goal of learning and helping others through simple, effective applications.
            </div>
          </div>
        </div>

        {/* Accordion Item 3 */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button className="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree">
              <strong>Why This Project Was Built</strong>
            </button>
          </h2>
          <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
            <div className="accordion-body" style={myStyle}>
              This project was built to practice React, improve coding skills, 
              and understand how real-world text tools work. It also serves as a learning project 
              for beginners to explore components, props, state, and basic React functionality while creating something useful.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
