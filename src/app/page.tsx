import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to ExtraCatchy</h1>
      <p className="mb-6">Discover extra catchy options for your next big project.</p>

      {/* Two Pics */}
      <div className="flex justify-center gap-6">
        <img
          src="/imag.jpeg"
          alt="Catchy Option 1"
          className="w-32 h-32 rounded-lg shadow-md object-cover"
        />
        <img
          src="/img.png"
          alt="Catchy Option 2"
          className="w-32 h-32 rounded-lg shadow-md object-cover"
        />
      </div>
    </div>
  );
};

export default HomePage;
