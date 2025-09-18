import data from '../data/monasteries.json';

function MonasteryList({ onSelect }) {
  return (
    <div>
      <h2>Monasteries</h2>
      {data.map(monastery => (
        <div key={monastery.id} onClick={() => onSelect(monastery.id)}>
          <h3>{monastery.name}</h3>
          <p>{monastery.description}</p>
        </div>
      ))}
    </div>
  );
}

export default MonasteryList;
