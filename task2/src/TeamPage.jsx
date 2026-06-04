import TeamHeader from './components/TeamHeader';
import TeamList from './components/TeamList';
import TeamFooter from './components/TeamFooter';
import './TeamPage.css';

function TeamPage() {
  return (
    <div className="team-page">
      <TeamHeader />
      <TeamList />
      <TeamFooter />
    </div>
  );
}

export default TeamPage;
