// import React, { useState } from "react";

// function ForgotPassword() {
//   const [step, setStep] = useState(1);

//   const [form, setForm] = useState({
//     username: "",
//     pin: "",
//     newPassword: "",
//     confirmPassword: "",
//   });

//   const [generatedPin, setGeneratedPin] = useState("");

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   // Step 1: Send PIN
//   const handleSendPin = (e) => {
//     e.preventDefault();
//     const pin = Math.floor(100000 + Math.random() * 900000).toString();
//     setGeneratedPin(pin);

//     alert("Your PIN is: " + pin); // simulate sending email/SMS
//     setStep(2);
//   };

//   // Step 2: Verify PIN
//   const handleVerifyPin = (e) => {
//     e.preventDefault();

//     if (form.pin === generatedPin) {
//       setStep(3);
//     } else {
//       alert("Invalid PIN ❌");
//     }
//   };

//   // Step 3: Reset Password
//   const handleResetPassword = (e) => {
//     e.preventDefault();

//     if (form.newPassword !== form.confirmPassword) {
//       alert("Passwords do not match ❌");
//       return;
//     }

//     alert("Password changed successfully ✅");
//     console.log("New Password:", form.newPassword);

//     // Reset everything
//     setStep(1);
//     setForm({
//       username: "",
//       pin: "",
//       newPassword: "",
//       confirmPassword: "",
//     });
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-500 to-pink-500">
//       <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

//         <h2 className="text-2xl font-bold text-center mb-6">
//           Forgot Password
//         </h2>

//         {/* STEP 1 */}
//         {step === 1 && (
//           <form onSubmit={handleSendPin} className="space-y-5">
//             <div>
//               <label className="block mb-1">Username or Email</label>
//               <input
//                 type="text"
//                 name="username"
//                 value={form.username}
//                 onChange={handleChange}
//                 placeholder="Enter username or email"
//                 className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400"
//                 required
//               />
//             </div>

//             <button className="w-full bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600">
//               Send PIN
//             </button>
//           </form>
//         )}

//         {/* STEP 2 */}
//         {step === 2 && (
//           <form onSubmit={handleVerifyPin} className="space-y-5">
//             <div>
//               <label className="block mb-1">Enter PIN</label>
//               <input
//                 type="text"
//                 name="pin"
//                 value={form.pin}
//                 onChange={handleChange}
//                 placeholder="Enter 6-digit PIN"
//                 className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400"
//                 required
//               />
//             </div>

//             <button className="w-full bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600">
//               Verify PIN
//             </button>
//           </form>
//         )}

//         {/* STEP 3 */}
//         {step === 3 && (
//           <form onSubmit={handleResetPassword} className="space-y-5">
//             <div>
//               <label className="block mb-1">New Password</label>
//               <input
//                 type="password"
//                 name="newPassword"
//                 value={form.newPassword}
//                 onChange={handleChange}
//                 placeholder="Enter new password"
//                 className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400"
//                 required
//               />
//             </div>

//             <div>
//               <label className="block mb-1">Confirm Password</label>
//               <input
//                 type="password"
//                 name="confirmPassword"
//                 value={form.confirmPassword}
//                 onChange={handleChange}
//                 placeholder="Confirm password"
//                 className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400"
//                 required
//               />
//             </div>

//             <button className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600">
//               Reset Password
//             </button>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ForgotPassword;