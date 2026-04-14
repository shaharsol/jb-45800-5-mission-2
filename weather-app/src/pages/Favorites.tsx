import { useEffect, useState } from "react";

const Favorites = () => {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(data);
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h1>מועדפים</h1>

        {favorites.map((city, i) => (
          <p key={i}>{city}</p>
        ))}
      </div>
    </div>
  );
};

export default Favorites;