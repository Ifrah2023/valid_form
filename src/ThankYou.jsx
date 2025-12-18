import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function ThankYou() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = location.state;

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <p className="text-lg">No user data found.</p>
        <button
          onClick={() => navigate('/')}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-green-100 text-gray-800">
      <div className="bg-white p-8 rounded-2xl shadow-md text-center">
        <h1 className="text-3xl font-bold mb-4 text-green-600">🎉 Thank You, {user.firstName}!</h1>
        <p className="mb-2">Your form was submitted successfully.</p>
        <div className="mt-4 text-left">
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.countryCode} {user.phone}</p>
        </div>
        <button
          onClick={() => navigate('/')}
          className="mt-6 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Go Back
        </button>
      </div>
    </div>
  );
}
