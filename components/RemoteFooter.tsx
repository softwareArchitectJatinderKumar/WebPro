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

// async function getFooterHtml() {
//   try {
//     const res = await fetch('https://includepages.lpu.in/newlpu/footer.php', {
//       cache: 'no-store', // Equivalent to fresh fetching
//     });
//     return res.text();
//   } catch (error) {
//     console.error('Error fetching PHP Footer:', error);
//     return '';
//   }
// }

// export default async function RemoteFooter() {
//   const html = await getFooterHtml();

//   return (
//     <>
//       {/* 1. The GTM Script (Replaces loadGTMScript) */}
//       <Script id="gtm-script" strategy="afterInteractive">
//         {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
//           new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
//           j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
//           'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
//           })(window,document,'script','dataLayer','GTM-P8ZP9K2');`}
//       </Script>

//       {/* 2. Injecting the PHP HTML (Replaces bypassSecurityTrustHtml) */}
//       <footer 
//         dangerouslySetInnerHTML={{ __html: html }} 
//       />
//     </>
//   );
// }