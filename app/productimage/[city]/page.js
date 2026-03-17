// import Link from "next/link";

// const API_BASE =
//   process.env.NEXT_PUBLIC_API_BASE || "https://www.100acress.com";

// async function getProperties(city, projectName, type, projectAddress) {
//   if (!city || typeof city !== "string") {
//     return { searchdata: [], error: null };
//   }

//   const searchKey = city.trim();
//   if (!searchKey) {
//     return { searchdata: [], error: null };
//   }

//   try {
//     const query = new URLSearchParams();
//     if (projectName) query.set("projectName", projectName);
//     if (type) query.set("type", type);
//     if (projectAddress) query.set("projectAddress", projectAddress);

//     const queryString = query.toString();
//     const url = `${API_BASE}/api/property/search/${encodeURIComponent(
//       searchKey
//     )}${queryString ? `?${queryString}` : ""}`;

//     const res = await fetch(url, {
//       cache: "no-store",
//       headers: { "Content-Type": "application/json" },
//     });

//     const data = await res.json().catch(() => ({}));

//     if (!res.ok) {
//       const message =
//         data?.message || (res.status === 404 ? "No properties found." : "Search failed.");
//       return { searchdata: [], error: message };
//     }

//     const list = data?.searchdata ?? data?.results ?? data?.properties ?? data?.data;
//     const searchdata = Array.isArray(list) ? list : [];

//     return { searchdata, error: null };
//   } catch (err) {
//     console.error("Search fetch error:", err);
//     return { searchdata: [], error: "Unable to load results. Please try again." };
//   }
// }

// function getImageSrc(item) {
//   const img = item?.frontImage ?? item?.image;
//   if (!img) return null;
//   return img.cdn_url ?? img.url ?? (typeof img === "string" ? img : null);
// }

// function getSlug(item) {
//   return (
//     item?.project_url ??
//     item?.slug ??
//     item?.permalink ??
//     item?._id ??
//     ""
//   );
// }

// export default async function Page({ params, searchParams }) {
//   const city = params?.city ?? "";
//   const projectName = searchParams?.projectName ?? "";
//   const type = searchParams?.type ?? "";
//   const projectAddress = searchParams?.projectAddress ?? "";

//   const { searchdata: properties, error } = await getProperties(
//     city,
//     projectName,
//     type,
//     projectAddress
//   );

//   const displayTitle = city ? decodeURIComponent(city) : "Search";
//   const hasFilters = projectName || type || projectAddress;

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-8 sm:py-10">
//       <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
//         Properties {displayTitle && `in ${displayTitle}`}
//       </h1>
//       {hasFilters && (
//         <p className="text-sm text-gray-500 mb-6">
//           {[projectName, type, projectAddress].filter(Boolean).join(" · ")}
//         </p>
//       )}

//       {error && (
//         <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 mb-6">
//           {error}
//         </div>
//       )}

//       {!error && (!properties || properties.length === 0) && (
//         <p className="text-gray-500">No properties found.</p>
//       )}

//       {!error && properties && properties.length > 0 && (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {properties.map((item) => {
//             const imageSrc = getImageSrc(item);
//             const slug = getSlug(item);
//             const href = slug ? `/property/${slug}` : "#";
//             const title =
//               item?.projectName ?? item?.title ?? item?.name ?? "Property";
//             const location =
//               item?.projectAddress ??
//               item?.location ??
//               item?.city ??
//               item?.address ??
//               "";
//             const price =
//               item?.price ??
//               item?.minPrice ??
//               item?.startingPrice ??
//               "";

//             return (
//               <div
//                 key={item._id ?? slug ?? Math.random()}
//                 className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-200 flex flex-col"
//               >
//                 <div className="relative w-full aspect-[4/3] bg-gray-100 shrink-0 overflow-hidden">
//                   {imageSrc ? (
//                     // eslint-disable-next-line @next/next/no-img-element
//                     <img
//                       src={imageSrc}
//                       alt={title}
//                       className="absolute inset-0 w-full h-full object-cover"
//                     />
//                   ) : (
//                     <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-sm">
//                       No image
//                     </div>
//                   )}
//                 </div>

//                 <div className="p-4 flex flex-col flex-1">
//                   <h2 className="text-lg font-semibold text-gray-900 line-clamp-2">
//                     {title}
//                   </h2>
//                   {location && (
//                     <p className="text-sm text-gray-500 mt-1 line-clamp-1">
//                       {location}
//                     </p>
//                   )}
//                   {item?.city && location !== item.city && (
//                     <p className="text-sm text-gray-500">{item.city}</p>
//                   )}
//                   {item?.builderName && (
//                     <p className="text-xs text-gray-400 mt-1">
//                       Builder: {item.builderName}
//                     </p>
//                   )}
//                   {item?.type && (
//                     <p className="text-xs text-gray-500 mt-0.5">
//                       Type: {item.type}
//                     </p>
//                   )}
//                   {price && (
//                     <p className="text-red-600 font-semibold mt-2">
//                       ₹ {price}
//                     </p>
//                   )}

//                   <div className="mt-auto pt-4">
//                     <Link
//                       href={href}
//                       className="inline-flex items-center justify-center w-full sm:w-auto px-4 py-2.5 text-sm font-medium rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors"
//                     >
//                       View Details
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// }

// import Image from "next/image";
// import Link from "next/link";

// const API_BASE =
//   process.env.NEXT_PUBLIC_API_BASE || "https://www.100acress.com";

// async function getProperties(city, projectName, type, projectAddress) {

//   if (!city) return [];

//   const query = new URLSearchParams();

//   if (projectName) query.set("projectName", projectName);
//   if (type) query.set("type", type);
//   if (projectAddress) query.set("projectAddress", projectAddress);

//   const url = `${API_BASE}/api/property/search/${encodeURIComponent(
//     city
//   )}?${query.toString()}`;

//   try {

//     const res = await fetch(url, {
//       cache: "no-store",
//     });

//     if (!res.ok) {
//       return [];
//     }

//     const data = await res.json();

//     return data?.searchdata || [];

//   } catch (error) {

//     console.error("API Error:", error);
//     return [];

//   }
// }

// export default async function Page({ params, searchParams }) {

//   const city = params?.city || "";

//   const projectName = searchParams?.projectName || "";
//   const type = searchParams?.type || "";
//   const projectAddress = searchParams?.projectAddress || "";

//   const properties = await getProperties(
//     city,
//     projectName,
//     type,
//     projectAddress
//   );

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-10">

//       <h1 className="text-2xl font-bold mb-6">
//         Properties in {city}
//       </h1>

//       {properties.length === 0 && (
//         <p className="text-gray-500">
//           No properties found.
//         </p>
//       )}

//       {properties.length > 0 && (

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

//           {properties.map((item) => {

//             const imageSrc =
//               item?.frontImage?.cdn_url || "/placeholder.jpg";

//             const slug =
//               item?.project_url ||
//               item?.slug ||
//               item?._id ||
//               "";

//             return (

//               <div
//                 key={item?._id}
//                 className="bg-white border rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
//               >

//                 <div className="relative w-full h-[220px]">

//                   <Image
//                     src={imageSrc}
//                     alt={item?.projectName || "Property"}
//                     fill
//                     className="object-cover"
//                   />

//                 </div>

//                 <div className="p-4">

//                   <h2 className="text-lg font-semibold">
//                     {item?.projectName || "Property"}
//                   </h2>

//                   {item?.projectAddress && (
//                     <p className="text-sm text-gray-500">
//                       {item.projectAddress}
//                     </p>
//                   )}

//                   {item?.builderName && (
//                     <p className="text-sm mt-1">
//                       Builder : {item.builderName}
//                     </p>
//                   )}

//                   {item?.type && (
//                     <p className="text-sm">
//                       Type : {item.type}
//                     </p>
//                   )}

//                   {item?.city && (
//                     <p className="text-sm">
//                       City : {item.city}
//                     </p>
//                   )}

//                   <div className="mt-4">

//                     <Link
//                       href={`/property/${slug}`}
//                       className="inline-block bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
//                     >
//                       View Details
//                     </Link>

//                   </div>

//                 </div>

//               </div>

//             );

//           })}

//         </div>

//       )}

//     </div>
//   );
// }
// import Image from "next/image";

// async function getData(){
//   const res = await  fetch("https://www.100acress.com/api/property/serach/delhi", {next:{revalidate:60}});
//   if(!res.ok){
//     throw new Error("Failed to fetch data  from api");
//   }
// return res.json();
// }
// export default async function Page({serachParams}){
//   const data = await getData();
//   let project = data?searchdata || [];
//   const city = serachParams?.city;
//   if(city){
//     project = project.filter((item)=>item.city)
//   }
//   return(
//     <div className="grid grid-cols-3 gap-6">
//       {project.map((project)=>{

//       }

//     </div>
//   )
// }
// import Image from "next/image";

// async function getData() {
//   const res = await fetch(
//     "https://www.100acress.com/api/property/serach/delhi",
//     { next: { revalidate: 60 } }
//   );

//   if (!res.ok) {
//     throw new Error("Failed to fetch data from API");
//   }

//   return res.json();
// }

// export default async function Page({ searchParams }) {
//   const data = await getData();

//   // API data
//   let projects = data?.searchdata || [];

//   const city = searchParams?.city;

//   // filter by city if query present
//   if (city) {
//     projects = projects.filter((item) =>
//       item.city?.toLowerCase().includes(city.toLowerCase())
//     );
//   }

//   return (
//     <div className="grid grid-cols-3 gap-6 p-6">
//       {projects.map((project) => {
//         const image =
//           project?.project_floorplan_Image?.[0]?.url ||
//           "/no-image.png";

//         return (
//           <div
//             key={project._id}
//             className="border rounded-xl overflow-hidden shadow-md hover:shadow-lg transition"
//           >
//             <div className="relative w-full h-[220px]">
//               <Image
//                 src={image}
//                 alt={project.projectName || "Project Image"}
//                 fill
//                 className="object-cover"
//               />
//             </div>

//             <div className="p-4">
//               <h2 className="text-lg font-semibold">
//                 {project.projectName}
//               </h2>

//               <p className="text-gray-600 text-sm mt-1">
//                 {project.projectAddress}
//               </p>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// }
// import Image from "next/image";

// async function getData(city, projectName, type, projectAddress) {
//   const params = new URLSearchParams();

//   if (projectName) params.append("projectName", projectName);
//   if (type) params.append("type", type);
//   if (projectAddress) params.append("projectAddress", projectAddress);

//   const url = `https://www.100acress.com/api/property/search/${city}?${params}`;

//   const res = await fetch(url, {
//     next: { revalidate: 60 },
//   });

//   if (!res.ok) {
//     throw new Error("Failed to fetch API");
//   }

//   return res.json();
// }

// export default async function Page({ searchParams }) {
//   const city = searchParams?.city || "delhi";
//   const projectName = searchParams?.projectName;
//   const type = searchParams?.type;
//   const projectAddress = searchParams?.projectAddress;

//   const data = await getData(city, projectName, type, projectAddress);

//   const projects = data?.searchdata || [];

//   return (
//     <div className="grid grid-cols-3 gap-6 p-6">
//       {projects.map((project) => {
//         const image =
//           project?.project_floorplan_Image?.[0]?.url ||
//           "/no-image.png";

//         return (
//           <div
//             key={project._id}
//             className="border rounded-lg overflow-hidden shadow"
//           >
//             <div className="relative w-full h-[200px]">
//               <Image
//                 src={image}
//                 alt={project.projectName}
//                 fill
//                 className="object-cover"
//               />
//             </div>

//             <div className="p-4">
//               <h2 className="font-semibold text-lg">
//                 {project.projectName}
//               </h2>
//               <p className="text-gray-500 text-sm">
//                 {project.projectAddress}
//               </p>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// }
import Image from "next/image";

async function getData(city, projectName) {
  const params = new URLSearchParams();

  if (projectName) params.append("projectName", projectName);

  const res = await fetch(
    `https://www.100acress.com/api/property/search/${city}?${params}`,
    { next: { revalidate: 60 } }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  return res.json();
}

export default async function Page({ searchParams }) {
  const city = searchParams?.city || "delhi";
  const projectName = searchParams?.projectName || "";

  const data = await getData(city, projectName);
  const projects = data?.searchdata || [];

  return (
    <div className="grid grid-cols-3 gap-6 p-6">
      {projects.map((project) => {
        const image =
          project?.project_floorplan_Image?.[0]?.url || "/no-image.png";

        return (
          <div key={project._id} className="border rounded-lg overflow-hidden">
            <div className="relative w-full h-[200px]">
              <Image
                src={image}
                alt={project.projectName}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-4">
              <h2 className="font-semibold text-lg">
                {project.projectName}
              </h2>

              <p className="text-sm text-gray-500">
                {project.projectAddress}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}