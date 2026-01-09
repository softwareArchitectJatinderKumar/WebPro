import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import myAppWebService from '../utils/myAppWebService';
// import Header from '../components/Header/Header';

const OurInstruments = () => {
  const router = useRouter();
  const [instrumentDetails, setInstrumentDetails] = useState(null);
  const [specifications, setSpecifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Ensure router is ready
    if (!router.isReady) return;

    // const { id, name, categoryId } = router.query;
    // const { id, name, categoryId, imageUrl } = router.query;
    const { id, name, categoryId, imageUrl, description } = router.query;

    // Also make sure required params are present
    if (!id || !categoryId) {
      setError('Missing instrument ID or category ID.');
      setIsLoading(false);
      return;
    }

    const fetchInstrumentDetails = async () => {
      try {
        const response = await myAppWebService.fetchSpecifications(categoryId, id);
        const specs = response?.item1 ?? [];
  
        // const instrument = {
        //   id: parseInt(id),
        //   instrumentName: name ?? 'Unknown Instrument',
        //   imageUrl: imageUrl || '/default-placeholder.png',
        //   description: 'This is a placeholder description.',
        //   isActive: true,
        // };
        const instrument = {
          id: parseInt(id),
          instrumentName: name ?? 'Unknown Instrument',
          imageUrl: imageUrl ?? '/default-placeholder.png',
          description: description ?? 'No description available',
          isActive: true,
        };
        
  
        setInstrumentDetails(instrument);
        setSpecifications(Array.isArray(specs) ? specs : []);
      } catch (err) {
        console.error('Error fetching specifications:', err);
        setError('Failed to load instrument details.');
      } finally {
        setIsLoading(false);
      }
    };
  
    fetchInstrumentDetails();
  }, [router.isReady]);


  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <>
      {/* <Header /> */}
    <div className="container mt-5">
      <h1>Instrument Details</h1>
      {instrumentDetails ? (
        <div>
          <h2>{instrumentDetails.instrumentName}</h2>
          {/* <p><strong>ID:</strong> {instrumentDetails.id}</p>
          <p><strong>Category:</strong> {router.query.categoryId}</p> */}
          {/* <img
            src={instrumentDetails.imageUrl}
            alt={instrumentDetails.instrumentName}
            className="img-fluid mb-3"
          /> */}
          <img
            src={instrumentDetails.imageUrl}
            alt={instrumentDetails.instrumentName}
            className="img-fluid mb-3"
          />

          <p><strong>Description:</strong> {instrumentDetails.description}</p>
          <p><strong>Status:</strong> {instrumentDetails.isActive ? 'Active' : 'Inactive'}</p>
        
          <h3>Specifications</h3>
          {specifications.length > 0 ? (
            <ul>
              {specifications.map((spec) => (
                <li key={spec.keyName || spec.id}>
                  <strong>{spec.keyName || 'Key'}:</strong> {spec.keyValue || spec.name}
                </li>
              ))}
            </ul>
          ) : (
            <p>No specifications available.</p>
          )}
        </div>
      ) : (
        <p>No instrument details available.</p>
      )}
    </div>
    </>
  );
};

export default OurInstruments;


// import { useRouter } from 'next/router';
// import { useEffect, useState } from 'react';
// import myAppWebService from '../utils/myAppWebService';

// const OurInstruments = () => {
//   const router = useRouter();
//   const { name, id, categoryId } = router.query; // Extract query parameters from the URL

//   const [instrumentDetails, setInstrumentDetails] = useState(null);
//   const [specifications, setSpecifications] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (name && id && categoryId) {
//       const fetchInstrumentDetails = async () => {
//         try {
//           const response = await myAppWebService.fetchSpecifications();
//           if (response?.item1?.length > 0) {
//             const allSpecifications = response.item1;

//             const cifInstrumentsDataData = [
//               { id: 1, isActive: true, instrumentName: 'Instrument A', imageUrl: '', description: '' },
//               { id: 2, isActive: false, instrumentName: 'Instrument B', imageUrl: '', description: '' },
//             ];

//             const activeInstrument = cifInstrumentsDataData.some(
//               (x) => x.isActive && x.id === parseInt(id, 10)
//             );

//             const instrument = cifInstrumentsDataData.find(
//               (x) => x.id === parseInt(id, 10)
//             );

//             if (instrument) {
//               setInstrumentDetails({
//                 instrumentName: instrument.instrumentName,
//                 imageUrl: instrument.imageUrl || '/default-placeholder.png',
//                 description: instrument.description || 'No description available',
//                 isActive: activeInstrument,
//               });
//             } else {
//               setError('Instrument not found.');
//             }

//             const filteredSpecifications = allSpecifications.filter(
//               (spec) => spec.categoryId === parseInt(categoryId, 10)
//             );
//             setSpecifications(filteredSpecifications);
//           } else {
//             setError('No specifications found.');
//           }
//         } catch (err) {
//           console.error('Error fetching specifications:', err);
//           setError('Failed to load instrument details.');
//         } finally {
//           setIsLoading(false);
//         }
//       };

//       fetchInstrumentDetails();
//     }
//   }, [id, categoryId]);

//   if (isLoading) {
//     return <div>Loading...</div>;
//   }

//   if (error) {
//     return <div>Error: {error}</div>;
//   }

//   return (
//     <div className="container mt-5">
//       <h1>Instrument Details</h1>
//       {instrumentDetails ? (
//         <div>
//           <h2>{instrumentDetails.instrumentName || 'Unknown Instrument'}</h2>
//           <p><strong>ID:</strong> {id}</p>
//           <p><strong>Category:</strong> {categoryId || 'Unknown Category'}</p>
//           <img
//             src={instrumentDetails.imageUrl}
//             alt={instrumentDetails.instrumentName || 'Instrument'}
//             className="img-fluid"
//           />
//           <p><strong>Description:</strong> {instrumentDetails.description}</p>
//           <p><strong>Status:</strong> {instrumentDetails.isActive ? 'Active' : 'Inactive'}</p>
//           <h3>Specifications</h3>
//           {specifications.length > 0 ? (
//             <ul>
//               {specifications.map((spec) => (
//                 <li key={spec.id}>{spec.name}</li>
//               ))}
//             </ul>
//           ) : (
//             <p>No specifications available for this category.</p>
//           )}
//         </div>
//       ) : (
//         <p>No details found for this instrument.</p>
//       )}
//     </div>
//   );
// };

// export default OurInstruments;



// import { useRouter } from 'next/router';
// import { useEffect, useState } from 'react';
// import myAppWebService from '../utils/myAppWebService';

// const OurInstruments = () => {
//   const router = useRouter();
//   const { name, id, categoryId } = router.query; // Extract query parameters from the URL

//   const [instrumentDetails, setInstrumentDetails] = useState(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (id) {
//       const fetchInstrumentDetails = async () => {
//         try {
//           const response = await myAppWebService.fetchSpecifications(); // Example API call
//           setInstrumentDetails(response);
//         } catch (err) {
//           console.error('Error fetching instrument details:', err);
//           setError('Failed to load instrument details');
//         } finally {
//           setIsLoading(false);
//         }
//       };

//       fetchInstrumentDetails();
//     }
//   }, [id]);

//   if (isLoading) {
//     return <div>Loading...</div>;
//   }

//   if (error) {
//     return <div>Error: {error}</div>;
//   }

//   return (
//     <div className="container mt-5">
//       <h1>Instrument Details</h1>
//       {instrumentDetails ? (
//         <div>
//           <h2>{instrumentDetails.name || 'Unknown Instrument'}</h2>
//           <p><strong>ID:</strong> {instrumentDetails.id}</p>
//           <p><strong>Category:</strong> {instrumentDetails.categoryName || 'Unknown Category'}</p>
//           <img
//             src={instrumentDetails.imageUrl || '/default-placeholder.png'}
//             alt={instrumentDetails.name || 'Instrument'}
//             className="img-fluid"
//           />
//           <p><strong>Description:</strong> {instrumentDetails.description || 'No description available'}</p>
//         </div>
//       ) : (
//         <p>No details found for this instrument.</p>
//       )}
//     </div>
//   );
// };

// export default OurInstruments;
