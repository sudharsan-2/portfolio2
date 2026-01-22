import "./Education.css";

const Education = () => {
  return (
    <div className="education-container">
      <h2>Education</h2>

      <div className="education-list">

        <div className="education-item">
          <h3>Bachelor of Engineering (Computer Science Engineering)</h3>
          <p className="college">Anna University</p>
          <p className="year">2017 – 2021</p>
        </div>

        <div className="education-item">
          <h3>Higher Secondary Certificate (HSC)</h3>
          <p className="college">National HR Secondary School</p>
          <p className="year">2016 – 2017</p>
        </div>

        <div className="education-item">
          <h3>Secondary School Leaving Certificate (SSLC)</h3>
          <p className="college">National HR Secondary School</p>
          <p className="year">2014 – 2015</p>
        </div>

      </div>
    </div>
  );
};

export default Education;
