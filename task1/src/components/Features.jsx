import Feature from './Feature';
import { features } from '../data';
import './Features.css';

function Features() {
  return (
    <div className="features-section">
      <h3>Можливості</h3>
      {features.map(feature => (
        <Feature
          key={feature.id}
          title={feature.title}
          description={feature.description}
        />
      ))}
    </div>
  );
}

export default Features;
