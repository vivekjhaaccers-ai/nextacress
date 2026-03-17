export async function getProperties(type) {

 const res = await fetch(
   `https://api.yoursite.com/properties?type=${type}`,
   {
     cache: "no-store"
   }
 )

 return res.json()
}