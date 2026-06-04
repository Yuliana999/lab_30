import Team from './Team';
import { teams } from '../data';
import './TeamList.css';

function TeamList() {
  return (
    <section className="team-list">
      {teams.map(team => (
        <Team
          key={team.id}
          name={team.name}
          description={team.description}
          color={team.color}
          members={team.members}
        />
      ))}
    </section>
  );
}

export default TeamList;
