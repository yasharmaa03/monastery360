import data from '../data/monasteries.json';

function MonasteryDetail({ id }) {
  const monastery = data.find(m => m.id === id);
  if (!monastery) return <div>Select a monastery to view details.</div>;

  return (
    <div>
      <h2>{monastery.name}</h2>
      <p>{monastery.description}</p>
      <h4>Events:</h4>
      <ul>
        {monastery.events?.map(event => (
          <li key={event.title}>{event.title} - {event.date}</li>
        ))}
      </ul>
    </div>
  );
}

export default MonasteryDetail;
