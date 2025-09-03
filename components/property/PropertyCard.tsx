import { PropertyCardProps } from "@/interfaces";

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="rounded-xl shadow-lg overflow-hidden bg-white">
      <img
        src={property.imageUrl}
        alt={property.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{property.title}</h3>
        <p className="text-gray-500">{property.location}</p>
        <p className="text-blue-600 font-bold mt-2">${property.price}/night</p>
      </div>
    </div>
  );
}
