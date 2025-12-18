// // src/form.jsx
// import React, { useState } from 'react';

// export default function ValidatedForm() {
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     username: '',
//     age: '',
//     email: '',
//     countryCode: '+92',
//     phone: '',
//     password: '',
//     confirmPassword: ''
//   });

//   const [errors, setErrors] = useState({});

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     // Age - only numbers, max 3 digits
//     if (name === 'age') {
//       if (!/^[0-9]*$/.test(value)) return;
//       if (value.length > 3) return;
//     }

//     // Name fields - only letters, max 10 chars
//     if (["firstName", "lastName", "username"].includes(name)) {
//       if (/[^a-zA-Z]/.test(value)) return;
//       if (value.length > 10) return;
//     }

//     // Phone - only digits, exactly 10 digits max
//     if (name === 'phone') {
//       if (!/^[0-9]*$/.test(value)) return; // only digits
//       if (value.length > 10) return; // limit to 10
//     }

//     setFormData({ ...formData, [name]: value });
//   };

//   const validate = () => {
//     const newErrors = {};

//     if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
//     if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
//     if (!formData.username.trim()) newErrors.username = 'Username is required';
//     if (!formData.age.trim()) newErrors.age = 'Age is required';

//     if (!formData.email) newErrors.email = 'Email is required';
//     else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
//       newErrors.email = 'Invalid email format';

//     // Phone validation
//     if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
//     else if (formData.phone.length !== 10)
//       newErrors.phone = 'Phone number must be exactly 10 digits';

//     if (!formData.password)
//       newErrors.password = 'Password is required';
//     else if (formData.password.length < 6)
//       newErrors.password = 'Password must be at least 6 characters';

//     if (formData.confirmPassword !== formData.password)
//       newErrors.confirmPassword = 'Passwords do not match';

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (validate()) {
//       console.log('✅ Form Submitted Successfully:', formData);
//     } else {
//       console.log('❌ Validation Errors:', errors);
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md space-y-4"
//       >
//         <h2 className="text-2xl font-bold text-center mb-4">Validated Form</h2>

//         {/* First Name */}
//         <div>
//           <label className="block mb-1 font-medium">First Name</label>
//           <input
//             type="text"
//             name="firstName"
//             value={formData.firstName}
//             onChange={handleChange}
//             className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//           {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName}</p>}
//         </div>

//         {/* Last Name */}
//         <div>
//           <label className="block mb-1 font-medium">Last Name</label>
//           <input
//             type="text"
//             name="lastName"
//             value={formData.lastName}
//             onChange={handleChange}
//             className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//           {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName}</p>}
//         </div>

//         {/* Username */}
//         <div>
//           <label className="block mb-1 font-medium">Username</label>
//           <input
//             type="text"
//             name="username"
//             value={formData.username}
//             onChange={handleChange}
//             className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//           {errors.username && <p className="text-red-500 text-sm">{errors.username}</p>}
//         </div>

//         {/* Age */}
//         <div>
//           <label className="block mb-1 font-medium">Age</label>
//           <input
//             type="text"
//             name="age"
//             value={formData.age}
//             onChange={handleChange}
//             className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//           {errors.age && <p className="text-red-500 text-sm">{errors.age}</p>}
//         </div>

//         {/* Email */}
//         <div>
//           <label className="block mb-1 font-medium">Email</label>
//           <input
//             type="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//           {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
//         </div>

//         {/* Phone Number */}
//         <div>
//           <label className="block mb-1 font-medium">Phone Number</label>
//           <div className="flex space-x-2">
//             <select
//               name="countryCode"
//               value={formData.countryCode}
//               onChange={handleChange}
//               className="border p-2 rounded w-24 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             >
//               <option value="+92">🇵🇰 +92</option>
//               <option value="+91">🇮🇳 +91</option>
//               <option value="+1">🇺🇸 +1</option>
//               <option value="+44">🇬🇧 +44</option>
//             </select>
//             <input
//               type="text"
//               name="phone"
//               value={formData.phone}
//               onChange={handleChange}
//               placeholder="10-digit number"
//               className="flex-1 border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           </div>
//           {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
//         </div>

//         {/* Password */}
//         <div>
//           <label className="block mb-1 font-medium">Password</label>
//           <input
//             type="password"
//             name="password"
//             value={formData.password}
//             onChange={handleChange}
//             className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//           {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
//         </div>

//         {/* Confirm Password */}
//         <div>
//           <label className="block mb-1 font-medium">Confirm Password</label>
//           <input
//             type="password"
//             name="confirmPassword"
//             value={formData.confirmPassword}
//             onChange={handleChange}
//             className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//           {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword}</p>}
//         </div>

//         {/* Submit */}
//         <button
//           type="submit"
//           className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
//         >
//           Submit
//         </button>
//       </form>
//     </div>
//   );
// }

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ValidatedForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    age: '',
    email: '',
    countryCode: '+92',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'age') {
      if (!/^[0-9]*$/.test(value)) return;
      if (value.length > 3) return;
    }

    if (["firstName", "lastName", "username"].includes(name)) {
      if (/[^a-zA-Z]/.test(value)) return;
      if (value.length > 10) return;
    }

    if (name === 'phone') {
      if (!/^[0-9]*$/.test(value)) return;
      if (value.length > 10) return;
    }

    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    if (!formData.age.trim()) newErrors.age = 'Age is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (formData.phone.length !== 10) newErrors.phone = 'Phone number must be 10 digits';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (formData.confirmPassword !== formData.password) newErrors.confirmPassword = 'Passwords do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log('✅ Form Submitted Successfully:', formData);
      navigate('/thank-you', { state: formData }); // ✅ Go to Thank You page with data
    } else {
      console.log('❌ Validation Errors:', errors);
    }
  };

  const getPhonePlaceholder = () => {
    return `Enter 10-digit number for ${formData.countryCode}`;
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md space-y-4">
        <h2 className="text-2xl font-bold text-center mb-4">Validated Form</h2>

        {/* First Name */}
        <div>
          <label className="block mb-1 font-medium">First Name</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName}</p>}
        </div>

        {/* Last Name */}
        <div>
          <label className="block mb-1 font-medium">Last Name</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName}</p>}
        </div>

        {/* Username */}
        <div>
          <label className="block mb-1 font-medium">Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.username && <p className="text-red-500 text-sm">{errors.username}</p>}
        </div>

        {/* Age */}
        <div>
          <label className="block mb-1 font-medium">Age</label>
          <input
            type="text"
            name="age"
            value={formData.age}
            onChange={handleChange}
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.age && <p className="text-red-500 text-sm">{errors.age}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
        </div>

        {/* Phone */}
        <div>
          <label className="block mb-1 font-medium">Phone Number</label>
          <div className="flex space-x-2">
            <select
              name="countryCode"
              value={formData.countryCode}
              onChange={handleChange}
              className="border p-2 rounded w-24 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="+92">🇵🇰 +92</option>
              <option value="+91">🇮🇳 +91</option>
              <option value="+1">🇺🇸 +1</option>
              <option value="+44">🇬🇧 +44</option>
            </select>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder={getPhonePlaceholder()}
              className="flex-1 border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
        </div>

        {/* Password */}
        <div>
          <label className="block mb-1 font-medium">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block mb-1 font-medium">Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword}</p>}
        </div>

        <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition">
          Submit
        </button>
      </form>
    </div>
  );
}
