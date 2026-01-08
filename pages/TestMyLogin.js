import React from 'react';
import styles from '../styles/login.module.css'; // Adjust the path as per your structure.
import { useState, useEffect } from 'react';
import myAppWebService from '../utils/myAppWebService';

const TestMyLogin = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [id]: type === 'checkbox' ? checked : value,
    });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.username) newErrors.username = 'Username is required.';
    if (!formData.password) newErrors.password = 'Password is required.';
    return newErrors;
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   const validationErrors = validateForm();
  //   debugger;
  //   await myAppWebService
  //     .LoginAzureServer(formData.username, formData.password, formData.rememberMe)
  //     .then((response) => {
  //       if (response.data != null || response.data != undefined) {
  //         console.log(response.data)
  //         // setInstruments(response.data.item1); // Use the item1 array
  //       } else {
  //         setErrors("Invalid API response format.");
  //       }
  //       // setInstruments(response.data);
  //     })
  //     .catch((err) => {
  //       console.error('Error fetching instruments:', err);
  //       setErrors('Failed to fetch instruments.');
  //     });
  //   if (Object.keys(validationErrors).length > 0) {
  //     setErrors(validationErrors);
  //   } else {
  //     console.log('Form submitted', formData);
  //     setErrors({});
  //     // Proceed with API call or further logic
  //   }
  // };
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
  
    try {
      const response = await myAppWebService.LoginAzureServer(
        formData.username,
        formData.password,
        formData.rememberMe
      );
  
      if (response && response.data) {
        if (response.data.isSuccess) {
          console.log('API Response:', response.data);
  
          // Handle successful login logic (e.g., redirect)
        } else {
          setErrors({ api: response.data.message || 'Authentication failed.' });
        }
      } else {
        setErrors({ api: 'Invalid API response format.' });
      }
    } catch (err) {
      console.error('Error during API call:', err);
      setErrors({ api: 'Failed to fetch data. Please try again later.' });
    }
  };
  return (
    <>
      <div className={`${styles.half} d-md-flex`}>
        <div
          className={`${styles.bg}`}
          style={{ backgroundImage: `url('/images/bg_1.jpg')` }}
        ></div>
        <div className={`${styles.contents}`}>
          <div className={`${styles.container}`}>
            <div className="row align-items-center justify-content-center">
              <div className="col-md-12">
                <div className={`${styles['form-block']} mx-auto`}>
                  <div className="text-center mb-5">
                    <h3>
                      Login to <strong>Colorlib</strong>
                    </h3>
                  </div>
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="form-group first">
                      <label htmlFor="username">Username</label>
                      <input
                        type="text"
                        className={`form-control ${errors.username ? 'is-invalid' : ''
                          }`}
                        placeholder="your-email@gmail.com"
                        id="username"
                        value={formData.username}
                        onChange={handleChange}
                      />
                      {errors.username && (
                        <div className="invalid-feedback">{errors.username}</div>
                      )}
                    </div>
                    <div className="form-group last mb-3">
                      <label htmlFor="password">Password</label>
                      <input
                        type="password"
                        className={`form-control ${errors.password ? 'is-invalid' : ''
                          }`}
                        placeholder="Your Password"
                        id="password"
                        value={formData.password}
                        onChange={handleChange}
                      />
                      {errors.password && (
                        <div className="invalid-feedback">{errors.password}</div>
                      )}
                    </div>

                    <div className="d-sm-flex mb-5 align-items-center">
                      <label className="control control--checkbox mb-3 mb-sm-0">
                        <span className="caption">Remember me</span>
                        <input
                          type="checkbox"
                          id="rememberMe"
                          checked={formData.rememberMe}
                          onChange={handleChange}
                        />
                        <div className="control__indicator"></div>
                      </label>
                      <span className="ml-auto">
                        <a href="#" className="forgot-pass">
                          Forgot Password
                        </a>
                      </span>
                    </div>

                    <input
                      type="submit"
                      value="Log In"
                      className="btn btn-block btn-primary"
                    />
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TestMyLogin;

// import React, { useState } from 'react';
// import { useFormik } from 'formik';
// import * as Yup from 'yup';
// import { TextField, Button, Typography, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
// import Link from 'next/link';
// import myAppWebService from '../utils/myAppWebService';
// import { useRouter } from 'next/router';
// import Cookies from 'js-cookie';
// import styles from '../styles/login.module.css';
// const TestMyLogin = () => {
//   const [role, setRole] = useState('');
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
//       try {
//         const response = await myAppWebService.getAuthoriseUserData(values.email, values.password, role);
//         if (response.item1.length < 1) {
//           setErrorMessage('Login failed. Invalid Data');
//         }
//         else {
//           console.log(response);
//           setErrorMessage('Login Success');

//           Cookies.set('authToken', response.item1.emailId);
//           Cookies.set('userRole', values.role);

//           // router.push('/dashboard'); 
//         }
//         formik.resetForm();
//       } catch (error) {
//         console.error('Login error:', error);
//         setErrorMessage('Login failed. Please check your credentials.');
//       }
//     },
//   });

//   return (
// <div style={{ maxWidth: '400px', margin: '0 auto', padding: '2rem' }}>
//     <Typography variant="h4" gutterBottom>
//         Login
//     </Typography>
//     <form onSubmit={formik.handleSubmit}>
//         <TextField
//             fullWidth
//             id="email"
//             name="email"
//             label="Email"
//             value={formik.values.email}
//             onChange={formik.handleChange}
//             error={formik.touched.email && Boolean(formik.errors.email)}
//             helperText={formik.touched.email && formik.errors.email}
//             margin="normal"
//         />
//         <TextField
//             fullWidth
//             id="password"
//             name="password"
//             label="Password"
//             type="password"
//             value={formik.values.password}
//             onChange={formik.handleChange}
//             error={formik.touched.password && Boolean(formik.errors.password)}
//             helperText={formik.touched.password && formik.errors.password}
//             margin="normal"
//         />
//         <FormControl fullWidth margin="normal">
//             <InputLabel id="role-select-label">Select Role</InputLabel>
//             <Select
//                 labelId="role-select-label"
//                 id="role"
//                 value={role}
//                 onChange={(e) => setRole(e.target.value)}
//                 error={!role && Boolean(formik.touched.role && formik.errors.role)}
//             >
//                 <MenuItem value="" disabled>Select Role</MenuItem>
//                 <MenuItem value="400001">External Acdemia </MenuItem>
//                 <MenuItem value="400002">Industry User</MenuItem>
//             </Select>
//         </FormControl>
//         {errorMessage && <Typography sx={{
//             padding: '0.2rem',
//             margin: '1rem',  
//             fontWeight: 'bold',  
//             fontSize: '0.875rem',  
//         }} color="error">{errorMessage}</Typography>}
//         <Button color="primary" variant="contained" fullWidth type="submit" disabled={!role}>
//             Login
//         </Button>
//     </form>
//     <div style={{ marginTop: '1rem', textAlign: 'center' }}>
//         <Link href="/signup">Sign Up</Link> | <Link href="/recover">Forgot Password?</Link>
//     </div>
// </div>
// <div className="d-md-flex half">
//   <div className={styles.bg + " bg"} style={{ backgroundImage: "url('/images/bg_1.jpg')" }}
//   ></div>
//   <div className={styles.contents}>
//     <div className={styles.container}>
//       <div className="row align-items-center justify-content-center">
//         <div className="col-md-12">
//           <div className="form-block mx-auto">
//             <div className="text-center mb-5">
//               <h3>
//                 Login to <strong>Colorlib</strong>
//               </h3>
//               {/* <p className="mb-4">Lorem ipsum dolor sit amet elit. Sapiente sit aut eos consectetur adipisicing.</p> */}
//             </div>
{/* <form onSubmit={handleSubmit}> */ }
{/* <form onSubmit={formik.handleSubmit}>
                  <div className="form-group first">
                    <label htmlFor="username">Username</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="your-email@gmail.com"
                      id="username"
                      required
                    />
                  </div>
                  <div className="form-group last mb-3">
                    <label htmlFor="password">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Your Password"
                      id="password"
                      required
                    />
                  </div>

                  <div className="d-sm-flex mb-5 align-items-center">
                    <label className="control control--checkbox mb-3 mb-sm-0">
                      <span className="caption">Remember me</span>
                      <input type="checkbox" defaultChecked />
                      <div className="control__indicator"></div>
                    </label>
                    <span className="ml-auto">
                      <a href="#" className="forgot-pass">
                        Forgot Password
                      </a>
                    </span>
                  </div>

                  <input
                    type="submit"
                    value="Log In"
                    className="btn btn-block btn-primary"
                  />
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestMyLogin;
 */}
