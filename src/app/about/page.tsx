import React from 'react';

const AboutPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">About ExtraCatchy</h1>
      <p className="mb-6">
        ExtraCatchy helps creators and businesses find unique, short, and 
        memorable names that stand out.
      </p>

      {/* Two Pics */}
      <div className="flex justify-center gap-6">
        <img
          src="/logol.jpeg"
          alt="About Pic 1"
          className="w-32 h-32 rounded-lg shadow-md object-cover"
        />
        <img
          src="/image.jpeg"
          alt="About Pic 2"
          className="w-32 h-32 rounded-lg shadow-md object-cover"
        />
      </div>
    </div>
  );
};

export default AboutPage;
