import './Feature.css';

function Feature({ title, description }) {
  return (
    <div className="feature-card">
      <h4 className="feature-title">{title}</h4>
      <p className="feature-desc">{description}</p>
    </div>
  );
}

export default Feature;
