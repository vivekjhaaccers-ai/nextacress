import PropertyCard from "./PropertyCard"
import { getProperties } from "@/lib/getProperties"

export default async function PropertyList({type}) {

 const properties = await getProperties(type)

 return (

  <div className="grid">

   {properties.map((p)=>(
     <PropertyCard key={p._id} property={p}/>
   ))}

  </div>

 )

}