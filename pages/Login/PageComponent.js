
import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Cookies from 'js-cookie';
import styles from './pageComponent.module.css'; // Import the CSS module
import { handleLogin } from './usePageLogic'; // Import the logic

const LoginForm = () => {
  const [errorMessage, setErrorMessage] = useState('');

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email address').required('Required'),
      password: Yup.string().required('Required'),
    }),
    onSubmit: async (values) => {
      const result = await handleLogin(values);
      if (result.error) {
        setErrorMessage(result.message);
      } else {
        Cookies.set('authToken', result.token);
        // Redirect to dashboard or another page
        // router.push('/dashboard');
      }
    },
  });

  return (
    <div className={"d-md-flex half " + styles.container}>
      <div className={"bg " + styles.imageContainer}></div>
      <div className={styles.contents}>
        <div className={" container " + styles.formContainer}>
          <div className='row align-items-center justify-content-center'>
            <div class="col-md-12">
              <div class="form-block mx-auto">
                <div class="text-center mb-5">

                  <h3>Login to <strong>Your App</strong></h3>
                </div>
                <form onSubmit={formik.handleSubmit}>
                  <div className={styles.formGroup}>
                    <label htmlFor="email">Email</label>
                    <input
                      type="text"
                      id="email"
                      name="email"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.email}
                      className={formik.touched.email && formik.errors.email ? styles.error : ''}
                    />
                    {formik.touched.email && formik.errors.email ? (
                      <div className={styles.errorMessage}>{formik.errors.email}</div>
                    ) : null}
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="password">Password</label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.password}
                      className={formik.touched.password && formik.errors.password ? styles.error : ''}
                    />
                    {formik.touched.password && formik.errors.password ? (
                      <div className={styles.errorMessage}>{formik.errors.password}</div>
                    ) : null}
                  </div>
                  <div className={styles.checkboxContainer}>
                    <label>
                      <input type="checkbox" defaultChecked />
                      Remember me
                    </label>
                    <a href="#" className={styles.forgotPassword}>Forgot Password?</a>
                  </div>
                  <button type="submit" className={styles.submitButton}>Log In</button>
                  {errorMessage && <div className={styles.errorMessage}>{errorMessage}</div>}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
// import React, { useState } from 'react';
// import { useFormik } from 'formik';
// import * as Yup from 'yup';
// import Cookies from 'js-cookie';
// import styles from './pageComponent.module.css'; // Import the CSS module
// import { handleLogin } from './usePageLogic'; // Import the logic

// const LoginForm = () => {
//   const [errorMessage, setErrorMessage] = useState('');

//   const formik = useFormik({
//     initialValues: {
//       email: '',
//       password: '',
//     },
//     validationSchema: Yup.object({
//       email: Yup.string().email('Invalid email address').required('Required'),
//       password: Yup.string().required('Required'),
//     }),
//     onSubmit: async (values) => {
//       const result = await handleLogin(values);
//       if (result.error) {
//         setErrorMessage(result.message);
//       } else {
//         Cookies.set('authToken', result.token);
//         // Redirect to dashboard or another page
//         // router.push('/dashboard');
//       }
//     },
//   });

//   return (
//     <div className="d-md-flex half">
//        <div className={styles.container}
//       ></div>
    
//       <div className={styles.formContainer}>
//         <h3>Login to <strong>Your App</strong></h3>
//         <form onSubmit={formik.handleSubmit}>
//           <div className={styles.formGroup}>
//             <label htmlFor="email">Email</label>
//             <input
//               type="text"
//               id="email"
//               name="email"
//               onChange={formik.handleChange}
//               onBlur={formik.handleBlur}
//               value={formik.values.email}
//               className={formik.touched.email && formik.errors.email ? styles.error : ''}
//             />
//             {formik.touched.email && formik.errors.email ? (
//               <div className={styles.errorMessage}>{formik.errors.email}</div>
//             ) : null}
//           </div>
//           <div className={styles.formGroup}>
//             <label htmlFor="password">Password</label>
//             <input
//               type="password"
//               id="password"
//               name="password"
//               onChange={formik.handleChange}
//               onBlur={formik.handleBlur}
//               value={formik.values.password}
//               className={formik.touched.password && formik.errors.password ? styles.error : ''}
//             />
//             {formik.touched.password && formik.errors.password ? (
//               <div className={styles.errorMessage}>{formik.errors.password}</div>
//             ) : null}
//           </div>
//           <div className={styles.checkboxContainer}>
//             <label>
//               <input type="checkbox" defaultChecked />
//               Remember me
//             </label>
//             <a href="#" className={styles.forgotPassword}>Forgot Password?</a>
//           </div>
//           <button type="submit" className={styles.submitButton}>Log In</button>
//           {errorMessage && <div className={styles.errorMessage}>{errorMessage}</div>}
//         </form>
//       </div>
//     </div>
//   );
// };

// export default LoginForm;