// import { useState, useEffect } from 'react';

// const usePageLogic = () => {
//     const [instruments, setInstruments] = useState([]);
//     const [selectedInstrument, setSelectedInstrument] = useState(null);
//     const [specifications, setSpecifications] = useState([]);
//     const [instrumentName, setInstrumentName] = useState('');
//     const [description, setDescription] = useState('');
//     const [isInstrumentActive, setIsInstrumentActive] = useState(false);

//     useEffect(() => {
//         // Fetch all instruments on load
//         fetch('/api/getAllInstruments')
//             .then((response) => response.json())
//             .then((data) => setInstruments(data))
//             .catch((err) => console.error('Error fetching instruments:', err));
//     }, []);

//     const handleInstrumentClick = async (categoryId, id) => {
//         try {
//             const response = await fetch('/api/fetchSpecifications');
//             const data = await response.json();

//             const activeInstrument = instruments.some(
//                 (instr) => instr.isActive && instr.id === id
//             );

//             const selected = instruments.find((instr) => instr.id === id);

//             setSelectedInstrument(selected);
//             setInstrumentName(selected.instrumentName);
//             setDescription(selected.description);
//             setIsInstrumentActive(activeInstrument);

//             const filteredSpecifications = data.filter(
//                 (spec) => spec.categoryId === categoryId
//             );

//             setSpecifications(filteredSpecifications);
//         } catch (err) {
//             console.error('Error fetching specifications:', err);
//         }
//     };

//     return {
//         instruments,
//         selectedInstrument,
//         specifications,
//         instrumentName,
//         description,
//         isInstrumentActive,
//         handleInstrumentClick,
//     };
// };

// export default usePageLogic;

// pages/instruments/useInstrumentsLogic.js
// import myAppWebService from '../../services/myAppWebService';

import { useState, useEffect } from 'react';
import myAppWebService from '../../utils/myAppWebService';


const useInstrumentsLogic = () => {
  const [instruments, setInstruments] = useState([]);
  const [specifications, setSpecifications] = useState([]);
  const [instrumentName, setInstrumentName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState(null);
  const [selectedInstrumentId, setSelectedInstrumentId] = useState(null); // ✅

  useEffect(() => {
    // Fetch instruments data on component mount
    myAppWebService
      .getAllInstruments()
      .then((response) => {
        if (response.item1) {
          setInstruments(response.item1); // Use the item1 array
        } else {
          setError("Invalid API response format.");
        }
        // setInstruments(response.data);
      })
      .catch((err) => {
        console.error('Error fetching instruments:', err);
        setError('Failed to fetch instruments.');
      });
  }, []);

  const handleInstrumentClick = (categoryId, instrumentId, instrument) => {
    if (!instrument.isActive) {
      console.log('Instrument is inactive. Click ignored.');
      return;
    }

    // Fetch specifications for the selected instrument
    myAppWebService
      .fetchSpecifications(categoryId, instrumentId)
      .then((response) => {
        // const { item1: specs } = response.item1;
        const specs = response.item1;

        setSpecifications(specs);
        setInstrumentName(instrument.instrumentName);
        setDescription(instrument.description);
        setSelectedInstrumentId(instrument.id); // ✅ Highlight selected
      })
      .catch((err) => {
        console.error('Error fetching specifications:', err);
        setError('Failed to fetch specifications.');
      });
  };

  return {
    instruments,
    specifications,
    instrumentName,
    description,
    handleInstrumentClick,
    selectedInstrumentId, // ✅ expose this
    error,
  };
};

export default useInstrumentsLogic;
