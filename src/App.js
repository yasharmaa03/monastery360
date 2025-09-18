import { useState } from 'react';
import MonasteryList from './components/MonasteryList';
import MonasteryDetail from './components/MonasteryDetail';

function App() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div>
      <h1>Monastery360: Sikkim Monasteries</h1>
      <MonasteryList onSelect={setSelectedId} />
      <MonasteryDetail id={selectedId} />
    </div>
  );
}

export default App;
