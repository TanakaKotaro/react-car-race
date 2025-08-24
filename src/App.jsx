import { useState } from "react";
import "./App.css";

function App() {
  const [cars, setCars] = useState([
    { id: 1, emoji: "🚗", lane: 1, speed: 5 },
    { id: 2, emoji: "🚙", lane: 2, speed: 7 },
    { id: 3, emoji: "🚕", lane: 3, speed: 10 },
  ]);

  const updateSpeed = (id, newSpeed) => {
    setCars((prev) =>
      prev.map((car) =>
        car.id === id ? { ...car, speed: Number(newSpeed) } : car
      )
    );
  };

  return (
    <div className="app">
      <h1>React Car Race 🚗💨</h1>

      {/* レース場（車が走るエリア） */}
      <div className="race-track">
        {cars.map((car) => (
          <div
            key={car.id}
            className="lane"
            style={{ top: `${car.lane * 60}px` }}
          >
            <span
              className="car"
              style={{
                animationDuration: `${10 / car.speed}s`,
              }}
            >
              {car.emoji}
            </span>
          </div>
        ))}
      </div>

      {/* 車の速度表 */}
      <div className="table-area">
        <h2>車の速度一覧</h2>
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>車</th>
              <th>速度</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car) => (
              <tr key={car.id}>
                <td>{car.emoji}</td>
                <td>
                  <input
                    type="number"
                    value={car.speed}
                    min="1"
                    onChange={(e) => updateSpeed(car.id, e.target.value)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
