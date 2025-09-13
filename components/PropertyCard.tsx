
import Image from "next/image";
import { formatCurrency } from "../utils/currency";
import { Property } from "../app/types/property";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <>
      <div className="relative h-48">
        <Image
          src={property.image}
          alt={property.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="p-4 space-y-1">
        <h2 className="text-lg font-semibold">{property.name}</h2>
        <p className="text-sm text-neutral-400">{property.addressProperty}</p>
        <p className="font-medium">
          {formatCurrency(property.priceProperty, "COP", { compact: true })}
        </p>
      </div>
    </>
  );
}
