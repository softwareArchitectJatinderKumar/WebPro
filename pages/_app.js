import { useEffect } from 'react';
import Head from 'next/head';
import Header from '../components/Header/Header';
import 'bootstrap/dist/css/bootstrap.min.css';
// import BootstrapClient from '../components/BootstrapClient';
function MyApp({ Component, pageProps }) {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      import('bootstrap/dist/js/bootstrap.bundle.min.js').catch((err) =>
        console.error('Bootstrap JS loading error:', err)
      );
    }
  }, []);


  return (
    <>
      <Head>
        {/* <link rel="stylesheet" href="https://www.lpu.in/css/radio-checkbox.css" type="text/css" />
        <link href="https://cdn.jsdelivr.net/npm/sweetalert2@7.28.11/dist/sweetalert2.min.css" rel="stylesheet" />
        <script src="//cdn.jsdelivr.net/npm/sweetalert2@11"></script>
        <link rel="stylesheet" href="https://www.lpu.in/lpu-assets/css/footer.css" type="text/css" />
        <script src="https://www.lpu.in/js/jquery.popupwindow.js" defer></script>

        <link rel="stylesheet" href="https://www.lpu.in/lpu-assets/css/custom.css" type="text/css" />
        <link rel="stylesheet" href="https://www.lpu.in/lpu-assets/css/header.css" type="text/css" />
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link rel="preload stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700;800;900&display=swap"
          as="font" /> */}
        {/* <link rel="stylesheet" href="https://www.lpu.in/lpu-assets/css/bootstrap.css" type="text/css" /> */}
        {/* <link rel="stylesheet" href="https://www.lpu.in/lpu-assets/style.css" type="text/css" /> */}
        {/* <link rel="stylesheet" href="https://www.lpu.in/lpu-assets/css/font-icons.css" type="text/css" />
        <link rel="stylesheet" href="https://www.lpu.in/lpu-assets/css/animate.css" type="text/css" />
        <link rel="stylesheet" href="https://www.lpu.in/lpu-assets/css/magnific-popup.css" type="text/css" />
        <link rel="stylesheet" href="https://www.lpu.in/lpu-assets/css/custom.css" type="text/css" />
        <link rel="stylesheet" href="https://www.lpu.in/lpu-assets/css/header.css" type="text/css" />
        <link rel="stylesheet" href="https://www.lpu.in/lpu-assets/slick/slick.css" type="text/css" />
        <script src="https://www.lpu.in/lpu-assets/js/plugins.js" rel="preload" as="script"></script>
        <script src="https://www.lpu.in/lpu-assets/slick/slick.js" rel="preload" as="script"></script> */}
        {/* <style>
    .cif-login,
    .cif-register {
      background-color: rgba(0, 0, 0, .05);
      padding: 15px;
    }

    .cif-login .cif-input-group {
      position: relative;
    }

    .cif-register label {
      text-transform: none !important;
    }
  </style> */}
      </Head>
      {/* <Header /> */}
      <div className="d-flex flex-column min-vh-100" >
        <main className="flex-fill container-fluid" >
          <Component {...pageProps} />
        </main>
      </div>
    </>
  );

}

export default MyApp;
