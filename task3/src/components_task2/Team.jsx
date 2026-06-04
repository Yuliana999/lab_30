import Member from './Member';
import './Team.css';

const colorMap = {
  blue: { border: '#3498db', bg: '#eaf4fb', badge: '#3498db' },
  purple: { border: '#9b59b6', bg: '#f5eef8', badge: '#9b59b6' },
  green: { border: '#27ae60', bg: '#eafaf1', badge: '#27ae60' },
  orange: { border: '#e67e22', bg: '#fef9f0', badge: '#e67e22' },
};

function Team({ name, description, color, members }) {
  const colors = colorMap[color] || colorMap.blue;

  return (
    <div
      className="team-block"
      style={{
        borderColor: colors.border,
        backgroundColor: colors.bg,
      }}
    >
      <div className="team-title-row">
        <span className="team-badge" style={{ backgroundColor: colors.badge }}>
          {name}
        </span>
        <p className="team-description">{description}</p>
      </div>
      <div className="members-list">
        {members.map(member => (
          <Member
            key={member.id}
            name={member.name}
            role={member.role}
            avatar={member.avatar}
            skills={member.skills}
          />
        ))}
      </div>
    </div>
  );
}

export default Team;
