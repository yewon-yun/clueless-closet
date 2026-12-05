import { useState } from "react";


// A single item: image + name + description
function ClothingCard({ item }) {
  return (
    <article className="closet-card">
      <img src={item.image} alt={item.name} className="closet-card__image" />
      <div className="closet-card__body">
        <h3>{item.name}</h3>
        <p className="closet-card__category">{item.category}</p>
        <p>{item.description}</p>
      </div>
    </article>
  );
}

