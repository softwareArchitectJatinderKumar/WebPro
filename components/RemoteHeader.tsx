import { useState, useEffect } from 'react';
import Script from 'next/script';
import parse from 'html-react-parser';

export default function RemoteHeader({ html }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      {/* GTM Script stays inside the Header component where it belongs */}
      <Script id="gtm-script" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-P8ZP9K2');`}
      </Script>

      <header id="lpu-header-container" suppressHydrationWarning>
        {/* We only render the parsed HTML after mounting to prevent hydration errors */}
        {mounted && html ? parse(html) : <div className="header-placeholder" style={{height: '100px'}} />}
      </header>
    </>
  );
}

// import Script from 'next/script';
// import parse from 'html-react-parser';

// export default function RemoteHeader({ html }) {
//   return (
//     <>
//       <Script id="gtm-script" strategy="afterInteractive">
//         {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
//           new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
//           j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
//           'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
//           })(window,document,'script','dataLayer','GTM-P8ZP9K2');`}
//       </Script>

//       <header id="remote-header-wrapper">
//         {html ? parse(html) : null}
//       </header>
//     </>
//   );
// }

// import { useState, useEffect } from 'react';
// import Script from 'next/script';
// import parse from 'html-react-parser';

// export default function RemoteHeader({ html }) {
//   const [mounted, setMounted] = useState(false);

//   // Ensures we only render the external HTML after the component is mounted
//   // This is the cleanest way to fix Hydration errors in Next.js 15
//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   return (
//     <>
//       <Script id="gtm-script" strategy="afterInteractive">
//         {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
//           new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
//           j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
//           'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
//           })(window,document,'script','dataLayer','GTM-P8ZP9K2');`}
//       </Script>

//       <header id="remote-header-wrapper" suppressHydrationWarning>
//         {mounted && html ? parse(html) : <div style={{ height: '100px' }} />}
//       </header>
//     </>
//   );
// }