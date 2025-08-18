import React from "react";

//destructuring in the line below allows you to use "zoos"
//in lieu of "props.zoos"

export default function ZooCards({ zoos }) {
  return (
    <div className="zoo-cards-container">
      {zoos.map((zoo) => {
        // Create the full address for Google Maps
        const fullAddress = zoo.location.display_address.join(", ");
        const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          fullAddress
        )}`;

        return (
          <div id="zoo-card" key={zoo.id}>
            <img id="zoo-pic" src={zoo.image_url} alt={zoo.name} />
            <h1 id="zoo-name"> {zoo.name}</h1>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="address-link"
            >
              <h3 id="address">{zoo.location.display_address[0]}</h3>
              <h3 id="address">{zoo.location.display_address[1]}</h3>
            </a>
          </div>
        );
      })}
    </div>
  );
}
