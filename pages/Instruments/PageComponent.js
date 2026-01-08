// import React from 'react';
// import styles from './PageComponent.module.css';
// import usePageLogic from './usePageLogic';

// const PageComponent = () => {
//     const {
//         instruments,
//         selectedInstrument,
//         specifications,
//         instrumentName,
//         description,
//         isInstrumentActive,
//         handleInstrumentClick,
//     } = usePageLogic();

//     return (
//         <section className={styles.section}>
//             <div className={styles.container}>
//                 <div className={styles.headingWrapper}>
//                     <h1>About the Instruments</h1>
//                 </div>
//                 <p>
//                     CIF of Lovely Professional University is equipped with sophisticated instruments...
//                 </p>
//                 <div className={styles.instrumentGrid}>
//                     {instruments.map((instrument) => (
//                         <div
//                             key={instrument.id}
//                             className={styles.instrumentBlock}
//                         >
//                             <a
//                                 className={styles.instrumentLink}
//                                 onClick={() => handleInstrumentClick(instrument.categoryId, instrument.id)}
//                                 data-is-active={instrument.isActive ? 'true' : 'false'}
//                             >
//                                 {instrument.instrumentName}
//                             </a>
//                         </div>
//                     ))}
//                 </div>
//             </div>

//             {selectedInstrument && (
//                 <section
//                     className={`${styles.section} ${isInstrumentActive ? styles.bgDarkYellow : ''
//                         }`}
//                 >
//                     <div className={styles.container}>
//                         <div>
//                             <h2>{instrumentName}</h2>
//                             <p>{description}</p>
//                             <ul>
//                                 {specifications.map((spec) => (
//                                     <li key={spec.keyName}>
//                                         <strong>{spec.keyName}:</strong> {spec.keyValue}
//                                     </li>
//                                 ))}
//                             </ul>
//                         </div>
//                     </div>
//                 </section>
//             )}
//         </section>
//     );
// };

// export default PageComponent;

// pages/instruments/InstrumentsPage.js
import React from 'react';
import styles from './PageComponent.module.css';
import useInstrumentsLogic from './usePageLogic';

const InstrumentsPage = () => {
  const {
    instruments,
    specifications,
    instrumentName,
    description,
    handleInstrumentClick,
    selectedInstrumentId, // ✅ grab it
    error,
  } = useInstrumentsLogic();

  return (
    <div>
      <section>
        <h1>About the Instruments</h1>
        <p>
          CIF of Lovely Professional University is equipped with sophisticated instruments to carry out spectral
          measurements, structure determination, and chemical analysis.
        </p>
 
        <div className={styles.instrumentGrid}>
          {instruments.map((instrument) => (
            <div key={instrument.id} className={styles.instrumentBlock}>
              <a
                className={`
                  ${styles.instrumentLink}
                  ${instrument.isActive ? styles.active : styles.inactive}
                  ${instrument.id === selectedInstrumentId ? styles.selected : ''}
                `}
                onClick={() =>
                  handleInstrumentClick(instrument.categoryId, instrument.id, instrument)
                }
              >
                {instrument.instrumentName}
              </a>
            </div>
          ))}
        </div>

      </section>

      {instrumentName && (
        <section>
          <h2>{instrumentName}</h2>
          <p>{description}</p>
          <ul>
            {specifications.map((spec) => (
              <li key={spec.keyName}>
                <strong>{spec.keyName}:</strong> {spec.keyValue}
              </li>
            ))}
          </ul>
        </section>
      )}

      {error && <p className={styles.errorMessage}>{error}</p>}
    </div>
  );
};

export default InstrumentsPage;
