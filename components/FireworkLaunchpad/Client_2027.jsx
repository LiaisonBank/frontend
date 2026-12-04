// "use client";

// import { useEffect, useState, useRef } from "react";
// import { usePathname } from "next/navigation";
// import Image from "next/image";
// import { getImageUrl } from "@/lib/utils/getImagehelper";
// import "./Client_2027.scss";

// // 5x3 grid patterns for 2, 0, 2, 7 (41 cards total)
// const DIGIT_MAPS = [
//   // 2
//   [
//     [1, 1, 1],
//     [0, 0, 1],
//     [1, 1, 1],
//     [1, 0, 0],
//     [1, 1, 1],
//   ],
//   // 0
//   [
//     [1, 1, 1],
//     [1, 0, 1],
//     [1, 0, 1],
//     [1, 0, 1],
//     [1, 1, 1],
//   ],
//   // 2
//   [
//     [1, 1, 1],
//     [0, 0, 1],
//     [1, 1, 1],
//     [1, 0, 0],
//     [1, 1, 1],
//   ],
//   // 7
//   [
//     [1, 1, 1],
//     [0, 0, 1],
//     [0, 0, 1],
//     [0, 0, 1],
//     [0, 0, 1],
//   ],
// ];

// const ClientS_2027 = () => {
//   const pathname = usePathname();

//   const [clients, setClients] = useState([]);
//   const [loaded, setLoaded] = useState(false);

//   const [offset, setOffset] = useState(0);
//   const sectionRef = useRef(null);
//   const [inView, setInView] = useState(false);

//   useEffect(() => {
//     const el = sectionRef.current;
//     if (!el) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setInView(true);
//           observer.disconnect(); // Trigger once
//         }
//       },
//       { threshold: 0.2 },
//     );

//     observer.observe(el);
//     return () => observer.disconnect();
//   }, []);

//   useEffect(() => {
//     if (clients.length <= 41) return;

//     const timer = setInterval(() => {
//       setOffset((prev) => (prev + 41) % clients.length);
//     }, 4000);

//     return () => clearInterval(timer);
//   }, [clients.length]);

//   useEffect(() => {
//     const controller = new AbortController();

//     const fetchClients = async () => {
//       try {
//         setLoaded(false);

//         const response = await fetch(
//           `${process.env.NEXT_PUBLIC_LOCAL_API_URL}/api/our-clients/foraccess`,
//           { signal: controller.signal },
//         );

//         if (!response.ok) {
//           throw new Error("Failed to fetch clients");
//         }

//         const result = await response.json();

//         if (result.success && Array.isArray(result.data)) {
//           setClients(result.data.slice(0, 45));
//           console.log("clients", result.data);
//         } else {
//           setClients([]);
//         }
//       } catch (error) {
//         if (error.name !== "AbortError") {
//           console.error("Client fetch error:", error);
//           setClients([]);
//         }
//       } finally {
//         if (!controller.signal.aborted) {
//           setLoaded(true);
//         }
//       }
//     };

//     fetchClients();

//     return () => controller.abort();
//   }, [pathname]);

//   // Distribute clients into three rows (used for mobile/tablet marquee)
//   const tracks = [
//     clients.filter((_, index) => index % 3 === 0),
//     clients.filter((_, index) => index % 3 === 1),
//     clients.filter((_, index) => index % 3 === 2),
//   ];

//   const renderTrack = (items, index) => {
//     if (!items.length) return null;

//     const duplicatedItems = [...items, ...items];

//     return (
//       <div
//         className={`clientFlow__track clientFlow__track--${index + 1}`}
//         key={index}
//       >
//         <div className="clientFlow__movingTrack">
//           {duplicatedItems.map((client, i) => {
//             const logoUrl = client.logo ? getImageUrl(client.logo) : null;

//             return (
//               <article
//                 className="clientFlow__logo"
//                 key={`${client.id || client.name || "client"}-${i}`}
//                 title={client.name || "Our Partner"}
//               >
//                 <div className="clientFlow__logoInner">
//                   {logoUrl ? (
//                     <Image
//                       src={logoUrl}
//                       alt={client.name || "Partner logo"}
//                       width={200}
//                       height={120}
//                       sizes="(max-width: 400px) 100px, (max-width: 768px) 120px, 160px"
//                       className="clientFlow__image"
//                       unoptimized
//                     />
//                   ) : (
//                     <span className="clientFlow__fallback">
//                       {client.name?.charAt(0)?.toUpperCase() || "C"}
//                     </span>
//                   )}
//                 </div>
//               </article>
//             );
//           })}
//         </div>
//       </div>
//     );
//   };

//   const render2027Mosaic = () => {
//     let logoIndex = 0;

//     return (
//       <div
//         className={`clientFlow__mosaic ${inView ? "clientFlow__mosaic--visible" : ""}`}
//         aria-label="2027 Client Mosaic"
//       >
//         {DIGIT_MAPS.map((matrix, digitIdx) => (
//           <div className="clientFlow__digit" key={digitIdx}>
//             {matrix.flat().map((cell, cellIdx) => {
//               if (!cell) {
//                 return <div className="clientFlow__cellEmpty" key={cellIdx} />;
//               }

//               const client = clients[(logoIndex + offset) % clients.length];
//               const currentIdx = logoIndex++;
//               const logoUrl = client?.logo ? getImageUrl(client.logo) : null;

//               return (
//                 <article
//                   className="clientFlow__logo clientFlow__logo--mosaic"
//                   style={{ "--stagger": `${currentIdx * 35}ms` }}
//                   key={`${client?.id || "c"}-${digitIdx}-${cellIdx}`}
//                   title={client?.name || "Our Partner"}
//                 >
//                   <div className="clientFlow__logoInner">
//                     {logoUrl ? (
//                       <Image
//                         src={logoUrl}
//                         alt={client.name || "Partner logo"}
//                         width={120}
//                         height={70}
//                         className="clientFlow__image"
//                         unoptimized
//                       />
//                     ) : (
//                       <span className="clientFlow__fallback">
//                         {client?.name?.charAt(0)?.toUpperCase() || "C"}
//                       </span>
//                     )}
//                   </div>
//                 </article>
//               );
//             })}
//           </div>
//         ))}
//       </div>
//     );
//   };

//   return (
//     <section
//       ref={sectionRef}
//       className="clientFlow"
//       aria-label="Our clients and partners"
//     >
//       <div className="clientFlow__container">
//         <div className="clientFlow__stage">
//           {!loaded ? (
//             <div className="clientFlow__status">
//               <span className="clientFlow__loader" />
//               <span>Loading our partners...</span>
//             </div>
//           ) : clients.length > 0 ? (
//             <>
//               {render2027Mosaic()}
//               <div className="clientFlow__tracks">
//                 {tracks.map((track, index) => renderTrack(track, index))}
//               </div>
//             </>
//           ) : (
//             <div className="clientFlow__status">No partners found</div>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ClientS_2027;
