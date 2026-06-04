import './Member.css';

function Member({ name, role, avatar, skills }) {
  return (
    <div className="member-card">
      <div className="member-avatar">{avatar}</div>
      <div className="member-info">
        <h4 className="member-name">{name}</h4>
        <p className="member-role">{role}</p>
        <div className="member-skills">
          {skills.map((skill, index) => (
            <span key={index} className="skill-badge">{skill}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Member;
