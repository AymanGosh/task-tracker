import './Filter.css';

const OPTIONS = ['all', 'active', 'completed'];

function Filter({ current, onChange }) {
  return (
    <div className="filter">
      {OPTIONS.map(option => (
        <button
          key={option}
          className={current === option ? 'active' : ''}
          onClick={() => onChange(option)}
        >
          {/* Capitalize the first letter for display */}
          {option.charAt(0).toUpperCase() + option.slice(1)}
        </button>
      ))}
    </div>
  );
}

export default Filter;
