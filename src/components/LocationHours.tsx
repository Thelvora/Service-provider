import React from 'react';

const LocationHours = () => {
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10">Location & Hours</h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-10">
          <div>
            <h3 className="text-xl font-bold mb-2">Our Location</h3>
            <p>123 Electrical Avenue, Lagos, Nigeria</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-2">Working Hours</h3>
            <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
            <p>Saturday: 9:00 AM - 4:00 PM</p>
            <p>Sunday: Closed</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationHours;
