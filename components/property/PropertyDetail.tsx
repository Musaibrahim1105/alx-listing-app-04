import { PropertyProps } from "@/interfaces";

export default function PropertyDetail({ property }: { property: PropertyProps }) {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow">
      <img
        src={property.image}
        alt={property.name}
        className="w-full h-72 object-cover rounded-lg"
      />

      <div className="mt-4">
        <h1 className="text-2xl font-bold">{property.name}</h1>
        <p className="text-gray-600">
          {property.address.city}, {property.address.state}, {property.address.country}
        </p>
        <p className="mt-2">⭐ Rating: {property.rating}</p>
        <p className="mt-2 text-blue-600 font-semibold text-xl">
          ${property.price} / night
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Discount: {property.discount || "No discount available"}
        </p>
      </div>

      <div className="mt-6">
        <h2 className="text-lg font-semibold">Offers</h2>
        <ul className="list-disc pl-6 mt-2 text-gray-700">
          <li>Bed: {property.offers.bed}</li>
          <li>Shower: {property.offers.shower}</li>
          <li>Occupants: {property.offers.occupants}</li>
        </ul>
      </div>

      <div className="mt-6">
        <h2 className="text-lg font-semibold">Categories</h2>
        <div className="flex flex-wrap mt-2">
          {property.category.map((cat) => (
            <span
              key={cat}
              className="bg-gray-200 rounded-full px-3 py-1 text-sm mr-2 mb-2"
            >
              {cat}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
