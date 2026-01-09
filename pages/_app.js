import 'bootstrap/dist/css/bootstrap.min.css';
// import '../styles/globals.css';
import App from 'next/app';
import RemoteHeader from '../components/RemoteHeader';
import RemoteFooter from '../components/RemoteFooter';
import Head from 'next/head';

function MyApp({ Component, pageProps, headerHtml, footerHtml }) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        <script src="https://www.lpu.in/lpu-assets/js/jquery.js"></script>
        <meta http-equiv="content-type" content="text/html; charset=utf-8" />

        <title>LPU -- Central Instrumentation Facility</title>
        <meta name="description"
          content="LPU Ranks 38th amongst all government private universities in India, NIRF Rankings-2023. LPU offering best diploma, undergraduate, postgraduate and doctorate (Ph.D) courses in Management (BBA/MBA), Engineering (B.Tech/M.Tech), Pharma, Science, Agriculture, Fashion, Law, Journalism, Hotel Management and Computer Application (BCA/MCA)" />
        <meta name="keywords"
          content="Best Private University Punjab, top Private University India, Private University, top Private University Jalandhar, LPU, Lovely Professional University,top universities in India,best universities in India,top private universities in India ,India best university ,best university for MBA in India ,Best University in India ,top universities in Punjab ,best b tech university in India,UGC recognized university,India’  top university,lovely professional university." />
        <meta name="robots" content="index, follow, archive" />
        <meta name="author" content="Lovely Professional University" />
        <meta name="publisher" content="Lovely Professional University" />
        <meta name="distribution" content="global" />
        <link rel="alternate" hreflang="en-in" href="https://www.lpu.in/cif/" />
        <link rel="canonical" href="https://www.lpu.in/cif/" />
        <meta property="og:title" content="Lovely Professional University is India's Best Private University" />
        <meta property="og:site_name" content="LPU" />
        <meta property="og:url" content="https://www.lpu.in" />
        <meta property="og:description"
          content="Lovely Professional University (LPU) ranks 38th amongst Universities in India by NIRF Ranking 2023. LPU Punjab offers programs for Undergraduate, Postgraduate, Research Scholars, PhD and working professionals via Regular, Distance, Online and welcomes international students. Admission open in LPU for 2024 batches. Apply online today at LPU." />
        <meta property="og:image" content="https://www.lpu.in/images/logo/logo-media.png" />
        <link rel="preconnect" href="https://www.lpu.in" />
        <link rel="dns-prefetch" href="https://www.lpu.in" />
        <link rel="preconnect" href="http://www.lpu.in" />
        <link rel="dns-prefetch" href="http://www.lpu.in" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/font/bootstrap-icons.css" />

        <link rel="stylesheet" href="https://www.lpu.in/lpu-assets/css/bootstrap.css" type="text/css" />

        <link rel="stylesheet" href="https://www.lpu.in/lpu-assets/style.css" type="text/css" />
        <link rel="stylesheet" href="https://www.lpu.in/lpu-assets/css/font-icons.css" type="text/css" />
        <link rel="stylesheet" href="https://www.lpu.in/lpu-assets/css/animate.css" type="text/css" />
        <link rel="stylesheet" href="https://www.lpu.in/lpu-assets/css/magnific-popup.css" type="text/css" />
        <link rel="stylesheet" href="https://www.lpu.in/lpu-assets/css/custom.css" type="text/css" />
        <link rel="stylesheet" href="https://www.lpu.in/lpu-assets/css/header.css" type="text/css" />
        <link rel="stylesheet" href="https://www.lpu.in/lpu-assets/slick/slick.css" type="text/css" />
        <script src="https://www.lpu.in/lpu-assets/js/plugins.js" rel="preload" as="script"></script>
        <script src="https://www.lpu.in/lpu-assets/slick/slick.js" rel="preload" as="script"></script>
        <script src="https://www.lpu.in/lpu-assets/js/functions.js" rel="preload" as="script"></script>
      </Head>
      <RemoteHeader html={headerHtml} />
      <main className="flex-fill container-fluid mb-5 pb-4">
        <Component {...pageProps} />
      </main>
      <RemoteFooter html={footerHtml} />
    </>
  );
}

// This runs on the server for every request
MyApp.getInitialProps = async (appContext) => {
  const appProps = await App.getInitialProps(appContext);

  const userAgent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

  try {
    const [headerRes, footerRes] = await Promise.all([
      fetch('https://includepages.lpu.in/newlpu/header.php', { headers: { 'User-Agent': userAgent } }),
      fetch('https://includepages.lpu.in/newlpu/footer.php', { headers: { 'User-Agent': userAgent } }) // Assuming footer exists
    ]);

    const headerHtml = await headerRes.text();
    const footerHtml = await footerRes.text();

    return { ...appProps, headerHtml, footerHtml };
  } catch (error) {
    console.error("Fetch Error:", error);
    return { ...appProps, headerHtml: '', footerHtml: '' };
  }
};

export default MyApp;

// import { useEffect } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import RemoteFooter from '../components/RemoteFooter';
// import RemoteHeader from "../components/RemoteHeader";
// function MyApp({ Component, pageProps }) {
//   useEffect(() => {
//     if (typeof window !== 'undefined') {
//       import('bootstrap/dist/js/bootstrap.bundle.min.js').catch((err) =>
//         console.error('Bootstrap JS loading error:', err)
//       );
//     }
//   }, []);


//   return (
//     <>
//         <RemoteHeader />
//       <div className="d-flex flex-column min-vh-100" >
//         <main className="flex-fill container-fluid" >
//           <Component {...pageProps} />
//         </main>
//       </div>
//         <RemoteFooter />
//     </>
//   );

// }

// export default MyApp;
