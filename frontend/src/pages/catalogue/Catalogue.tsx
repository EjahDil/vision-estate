// import { useMemo, useState } from "react";
// import AppShell from "../../components/layout/AppShell";
// import SectionHeader from "../../components/sections/SectionHeader";
// import ListingCard from "../../components/sections/ListingCard";
// import Button from "../../components/ui/Button";
// import Input from "../../components/ui/Input";
// import { listListings } from "../../api/listings";
// import { useApi } from "../../hooks/useApi";
// import { mapListingToCard } from "../../utils/listing";
// import { useNavigate } from "react-router-dom"; 

// const Catalogue = () => {
//   const [filters, setFilters] = useState({
//     location: "",
//     minPrice: "",
//     maxPrice: "",
//     rooms: ""
//   });
//   const navigate = useNavigate();
//   const [query, setQuery] = useState<Record<string, unknown>>({});
//   const { data, isLoading, error } = useApi(
//     () => listListings(query),
//     [query]
//   );

//   const listings = useMemo(() => (data ?? []).map(mapListingToCard), [data]);

//    const goToComparePage = () => {
//     navigate("/catalogue/compare"); // <-- navigate to compare page
//   };

//   const applyFilters = () => {
//     setQuery({
//       location: filters.location || undefined,
//       min_price: filters.minPrice ? Number(filters.minPrice) : undefined,
//       max_price: filters.maxPrice ? Number(filters.maxPrice) : undefined,
//       rooms: filters.rooms ? Number(filters.rooms) : undefined
//     });
//   };

//   return (
//     <AppShell>
//       <div className="flex flex-col gap-10 lg:flex-row">
//         <aside className="w-full max-w-xs space-y-6">
//           <SectionHeader title="Filters" />
//           <div className="space-y-4">
//             <Input
//               label="Min Price"
//               placeholder="1000000"
//               value={filters.minPrice}
//               onChange={(event) => setFilters((prev) => ({ ...prev, minPrice: event.target.value }))}
//             />
//             <Input
//               label="Max Price"
//               placeholder="10000000"
//               value={filters.maxPrice}
//               onChange={(event) => setFilters((prev) => ({ ...prev, maxPrice: event.target.value }))}
//             />
//             {/* <Input
//               label="Rooms"
//               placeholder="2"
//               value={filters.rooms}
//               onChange={(event) => setFilters((prev) => ({ ...prev, rooms: event.target.value }))}
//             /> */}
//             <Input
//               label="Location"
//               placeholder="City or neighborhood"
//               value={filters.location}
//               onChange={(event) => setFilters((prev) => ({ ...prev, location: event.target.value }))}
//             />
//           </div>
//           <Button variant="secondary" onClick={applyFilters}>
//             Apply Filters
//           </Button>
//         </aside>

//         <section className="flex-1 space-y-6">
//           <div className="flex items-center justify-between">
//             <SectionHeader title="Catalogue" subtitle="Explore curated luxury listings" />
//             {/* <Button variant="accent">VR View</Button> */}
//             <Button variant="accent" onClick={goToComparePage}>
//               Compare Listings
//             </Button>
//           </div>
//           {error && <p className="text-xs text-rose-500">{error}</p>}
//           {isLoading && <p className="text-sm text-muted">Loading listings...</p>}
//           {!isLoading && !error && listings.length === 0 && (
//             <p className="text-sm text-muted">
//               No approved listings available yet. New listings appear after admin approval.
//             </p>
//           )}
//           <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
//             {listings.map((listing) => (
//               <ListingCard key={listing.id ?? listing.title} {...listing} />
//             ))}
//           </div>
//         </section>
//       </div>
//     </AppShell>
//   );
// };

// export default Catalogue;


import { useMemo, useState } from "react";
import AppShell from "../../components/layout/AppShell";
import SectionHeader from "../../components/sections/SectionHeader";
import ListingCard from "../../components/sections/ListingCard";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { catalogueListings } from "../../data/listings";
import { listListings } from "../../api/listings";
import { useApi } from "../../hooks/useApi";
import { mapListingToCard } from "../../utils/listing";
import { useNavigate } from "react-router-dom"; 
import Select from "../../components/ui/Select";




const DEFAULT_FILTERS = {
  location: "",
  minPrice: "",
  maxPrice: "",
  rooms: "",
  propertyType: ""
};


const Catalogue = () => {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const navigate = useNavigate();
  const [query, setQuery] = useState<Record<string, unknown>>({});
  const { data, isLoading, error } = useApi(
    () => listListings(query),
    [query]
  );

  const listings = useMemo(() => {
    if (data && data.length > 0) {
      return data.map(mapListingToCard);
    }
    return catalogueListings;
  }, [data]);

   const goToComparePage = () => {
    navigate("/catalogue/compare");
  };

  const applyFilters = () => {
    setQuery({
      location: filters.location || undefined,
      min_price: filters.minPrice ? Number(filters.minPrice) : undefined,
      max_price: filters.maxPrice ? Number(filters.maxPrice) : undefined,
      rooms: filters.rooms ? Number(filters.rooms) : undefined,
      property_type: filters.propertyType || undefined
    });
  };

  const resetFilters = () => {
  setFilters(DEFAULT_FILTERS);
  setQuery({});
};

  return (
    <AppShell>
      <div className="flex flex-col gap-10 lg:flex-row">
        <aside className="w-full max-w-xs space-y-6">
          <SectionHeader title="Filters" />
          <div className="space-y-4">
            <Input
              label="Min Price"
              placeholder="1000000"
              value={filters.minPrice}
              onChange={(event) => setFilters((prev) => ({ ...prev, minPrice: event.target.value }))}
            />
            <Input
              label="Max Price"
              placeholder="10000000"
              value={filters.maxPrice}
              onChange={(event) => setFilters((prev) => ({ ...prev, maxPrice: event.target.value }))}
            />
            {/* <Input
              label="Rooms"
              placeholder="2"
              value={filters.rooms}
              onChange={(event) => setFilters((prev) => ({ ...prev, rooms: event.target.value }))}
            /> */}
            <Input
              label="Location"
              placeholder="City or neighborhood"
              value={filters.location}
              onChange={(event) => setFilters((prev) => ({ ...prev, location: event.target.value }))}
            />
            
              <Select
                  label="Property Type"
                  value={filters.propertyType}
                  onChange={(event) =>
                    setFilters((prev) => ({
                      ...prev,
                      propertyType: event.target.value
                    }))
                  }
                >
                  <option value="">All</option>
                  <option value="Luxury">Luxury</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="Condo">Condo</option>
                </Select>

          </div>
            <div className="flex gap-2">
            <Button variant="accent" onClick={applyFilters}>
              Apply Filters
            </Button>

            <Button variant="ghost" onClick={resetFilters}>
              Reset
            </Button>
          </div>
        </aside>

        <section className="flex-1 space-y-6">
          <div className="flex items-center justify-between">
            <SectionHeader title="Catalogue" subtitle="Explore curated luxury listings" />

            <Button variant="accent" onClick={goToComparePage}>
              Compare Listings
            </Button>
          </div>
          {error && <p className="text-xs text-rose-500">{error}</p>}
          {isLoading && <p className="text-sm text-muted">Loading listings...</p>}
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {listings.map((listing) => (
              <ListingCard key={listing.id ?? listing.title} {...listing} />
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
};

export default Catalogue;
