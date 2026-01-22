import "./Skills.css";
import {
  DesktopOutlined,
  ToolOutlined,
  SettingOutlined,
  UserOutlined,
  BugOutlined,
  CloudServerOutlined,
} from "@ant-design/icons";

const Skills = () => {
  return (
    <section className="skills-container" id="skills">
      <h2>Skills</h2>

      <div className="skills-grid">
        <div className="skill-card">
          <DesktopOutlined className="icon" />
          <p>Hardware & Software Troubleshooting</p>
        </div>

        <div className="skill-card">
          <ToolOutlined className="icon" />
          <p>System Tools & Utilities</p>
        </div>

        <div className="skill-card">
          <SettingOutlined className="icon" />
          <p>System Configuration & Maintenance</p>
        </div>

        <div className="skill-card">
          <BugOutlined className="icon" />
          <p>Issue Diagnosis & Resolution</p>
        </div>

        <div className="skill-card">
          <CloudServerOutlined className="icon" />
          <p>Server & OS Support</p>
        </div>

        <div className="skill-card">
          <UserOutlined className="icon" />
          <p>User Technical Support</p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
