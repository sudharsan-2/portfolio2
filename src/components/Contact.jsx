import "./Contact.css";
import {
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";
// import Dinesh Resume from "../assets/Dinesh Resume.pdf";

const Contact = () => {
  return (
    <div className="contact-container">
      <h2>Contact</h2>

      <div className="contact-card">
        {/* Phone */}
        <div className="contact-item">
          <PhoneOutlined className="icon" />
          <a href="tel:+919994874914">+91 99948 74914</a>
        </div>

        {/* Email */}
        <div className="contact-item">
          <MailOutlined className="icon" />
          <a href="mailto:dk969138@gmail.com">
            dk969138@gmail.com
          </a>
        </div>

        {/* Location */}
        <div className="contact-item">
          <EnvironmentOutlined className="icon" />
          <span>Thiruvarur District, Tamil Nadu</span>
        </div>
      </div>
    </div>
  );
};

export default Contact;
