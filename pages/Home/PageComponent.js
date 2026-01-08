import React from 'react';
import styles from './PageComponent.module.css';

const PageComponent = ({ data, handleAction }) => {
  
  return (
    // <div className={styles.container} >
    //   <h1>{data.title}</h1>
    //   <button onClick={handleAction}>Click Me</button>
    // </div>
    <>
      <section className={styles.section +" bg-dark-yellow pb-0"}>
        <div className={styles.container}>
          <div className={styles.heading-wraper +" mb-4"}>
            <div className={styles.main-head}>
              <h1>Central Instrumentation Facility</h1>
              <div className={styles.call-action}>
                <br />
                <a href="#" className={styles.d-none}><img src="https://www.lpu.in/lpu-assets/images/cif/login.svg" /></a>
              </div>
            </div>

          </div>
          <p>Central Instrumentation Facility of LPU houses a wide range of high-end instruments for pushing the
            boundaries of research in science and technology to higher level. These instruments and facilities help
            the faculties, research scholars and students to carry out globally competitive research in basic,
            applied and medical sciences.
            The Center also hopes for expansion of the facilities each year making it a core facility in the
            country. By realizing CIF we expect a prominent hub for pioneering and collaborative analytical research
            in our country. CIF runs under the purview of Division of Research and Development of the university and
            is expected to self-sustain by revenue generation for the upkeep and maintenance of the instruments.</p>
          <div className={styles.banner +" mb-5" }>
            <img src="https://www.lpu.in/lpu-assets/images/cif/banner.jpg" />
          </div>
          <div className={styles.section-red + " p-4"}>
            <div className={styles.heading-wraper + " mb-4" }>
              <div className={styles.main-head}>
                <h2 className={styles.white}>What we offer</h2>
              </div>
              <div className={styles.bottom-line}></div>
              <div className={styles.cif-fact + " row"} >
                <div className={styles.facts +" col-lg-4 col-12" }>
                  <div className={styles.icon}><img src="https://www.lpu.in/lpu-assets/images/cif/icon.svg" alt="icon"/>
                  </div>
                  <span className={styles.head }>Leading class testing equipments</span>
                  <p>CIF of Lovely Professional University is equipped with sophisticated instruments to carry
                    out spectral measurements, structure determination, and chemical analysis.</p>
                </div>
                <div className={styles.facts + " col-lg-4 col-12" }>
                  <div className={styles.icon }><img src="https://www.lpu.in/lpu-assets/images/cif/icon.svg" alt="icon"/>
                  </div>
                  <span className={styles.head }>Hugh degree of reliable and quick test results</span>
                  <p>Given the time-tested machines & committed research base, CIF can assure authentic &
                    reproducible results</p>
                </div>
                <div className={styles.facts + " col-lg-4 col-12" }>
                  <div className={styles.icon }><img src="https://www.lpu.in/lpu-assets/images/cif/icon.svg" alt="icon"/>
                  </div>
                  <span className={styles.head }>Dedicated CIF team</span>
                  <p>We have committed faculty members, scientific operators, and administrative officers
                    working round the clock to support you with quality services.</p>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section }>
        <div className={styles.container}>
          <div className={styles.heading-wraper + " mb-4"}>
            <div className={styles.main-head}>
              <h2>Facilities</h2>
              <div className={styles.call-action}>
                <a  href="#" className={styles.link-btn }>
                <img src="https://www.lpu.in/lpu-assets/images/icons/chevron-right.svg" alt="Icon"/>Know
                  more</a>
              </div>
            </div>
          </div>
          <p>CIF of Lovely Professional University is equipped with sophisticated instruments to carry out spectral
            measurements, structure determination and chemical analysis. Click on the instrument name in the
            following table to view their description.</p>
          <div className={styles.row + " " + styles.influ-latest-video +" " + styles+cif-facilties}>
            <div className={styles.col-md-3}>
              <div className={styles.mb-4}>
                <img src="https://www.lpu.in/lpu-assets/images/cif/facilities-1.jpg" />
              </div>
              <div className={styles.mb-5}>
                <a href="/Instruments" routerLink="ourInstruments">
                  Gc-MS / MS with Flame
                  lonization Detector</a>
              </div>
            </div>
            <div className={styles.col-md-3}>
              <div className={styles.mb-4}>
                <img src="https://www.lpu.in/lpu-assets/images/cif/facilities-1.jpg" />
              </div>
              <div className={styles.mb-5}>
                Gc-MS / MS with Flame
                lonization Detector
              </div>
            </div>
            <div className={styles.col-md-3 }>
              <div className={styles.mb-4 }>
                <img src="https://www.lpu.in/lpu-assets/images/cif/facilities-1.jpg" />
              </div>
              <div className={styles.mb-5}>
                Gc-MS / MS with Flame
                lonization Detector
              </div>
            </div>
            <div className={styles.col-md-3}>
              <div className={styles.mb-4}>
                <img src="https://www.lpu.in/lpu-assets/images/cif/facilities-1.jpg" />
              </div>
              <div className={styles.mb-5}>
                Gc-MS / MS with Flame
                lonization Detector
              </div>
            </div>
            <div className={styles.col-md-3 }>
              <div className={styles.mb-4 }>
                <img src="https://www.lpu.in/lpu-assets/images/cif/facilities-1.jpg" />
              </div>
              <div className={styles.mb-5}>
                Gc-MS / MS with Flame
                lonization Detector
              </div>
            </div>
            <div className={styles.col-md-3 }>
              <div className={styles.mb-4} >
                <img src="https://www.lpu.in/lpu-assets/images/cif/facilities-1.jpg" />
              </div>
              <div className={styles.mb-5}>
                Gc-MS / MS with Flame
                lonization Detector
              </div>
            </div>
            <div className={styles.col-md-3 }>
              <div className={styles.mb-4 }>
                <img src="https://www.lpu.in/lpu-assets/images/cif/facilities-1.jpg" />
              </div>
              <div className={styles.mb-5}>
                Gc-MS / MS with Flame
                lonization Detector
              </div>
            </div>
            <div className={styles.col-md-3}>
              <div className={styles.mb-4}>
                <img src="https://www.lpu.in/lpu-assets/images/cif/facilities-1.jpg" />
              </div>
              <div className={styles.mb-5}>
                Gc-MS / MS with Flame
                lonization Detector
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PageComponent;
