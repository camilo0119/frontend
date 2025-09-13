
import Link from "next/link";
import Image from "next/image";
import { formatCurrency } from "../utils/currency";
import { Property } from "./types/property";
import { PropertyCard } from "../components/PropertyCard";

const API = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

async function fetchProperties(searchParams: URLSearchParams) {
  const qs = searchParams.toString();
  const res = await fetch(`${API}/api/properties?${qs}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to load");
  return res.json();
}

export default async function Page({ searchParams }: { searchParams: { [key: string]: string | string[] | undefined } }) {
  const params = new URLSearchParams();
  if (searchParams.name && typeof searchParams.name === "string") params.set("name", searchParams.name);
  if (searchParams.address && typeof searchParams.address === "string") params.set("address", searchParams.address);
  if (searchParams.minPrice && typeof searchParams.minPrice === "string") params.set("minPrice", searchParams.minPrice);
  if (searchParams.maxPrice && typeof searchParams.maxPrice === "string") params.set("maxPrice", searchParams.maxPrice);
  const page = typeof searchParams.page === "string" ? searchParams.page : "1";
  params.set("page", page);
  params.set("pageSize", "12");

  const data = await fetchProperties(params);
  return (
    <div className="space-y-8">
      
      <div className="card p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Buscar Propiedades</h3>
        <form className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <input 
            name="name" 
            placeholder="Nombre de la propiedad" 
            className="input md:col-span-1" 
            defaultValue={String(searchParams.name ?? "")} 
          />
          <input 
            name="address" 
            placeholder="Dirección" 
            className="input md:col-span-2" 
            defaultValue={String(searchParams.address ?? "")} 
          />
          <input 
            name="minPrice" 
            placeholder="Precio mínimo" 
            type="number" 
            className="input md:col-span-1" 
            defaultValue={String(searchParams.minPrice ?? "")} 
          />
          <input 
            name="maxPrice" 
            placeholder="Precio máximo" 
            type="number" 
            className="input md:col-span-1" 
            defaultValue={String(searchParams.maxPrice ?? "")} 
          />
          <button 
            className="button md:col-span-5 bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500" 
            type="submit"
          >
            Buscar Propiedades
          </button>
        </form>
      </div>

      {/* Properties Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-900">
            Propiedades Disponibles ({data.totalItems})
          </h3>
          <p className="text-gray-600">
            Página {data.page} de {data.totalPages}
          </p>
        </div>
        
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.items.map((p: Property) => (
            <Link key={p.id} href={`/property/${p.id}`} className="group">
              <div className="card overflow-hidden group-hover:shadow-lg transition-shadow duration-300">
                <PropertyCard property={p} />
              </div>
            </Link>
          ))}
        </section>
      </div>

      {/* Pagination */}
      {data.totalPages > 1 && (
        <div className="flex justify-center">
          <div className="flex gap-2">
            {Array.from({ length: data.totalPages }).map((_, i) => {
              const n = i + 1;
              const qp = new URLSearchParams(params); 
              qp.set("page", String(n));
              const isCurrentPage = n === parseInt(page);
              
              return (
                <Link 
                  key={n} 
                  href={`/?${qp.toString()}`} 
                  className={`button px-4 py-2 ${
                    isCurrentPage 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {n}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
