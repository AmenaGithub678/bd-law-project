import React, { useEffect, useState } from 'react';
import { getAppointment } from '../utils';

const About = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const savedAppointments = getAppointment();
    setAppointments(savedAppointments);
  }, []);

  if (appointments.length === 0) {
    return <h2 className="text-center mt-10">No appointment data available.</h2>;
  }

  return (
    <div>
      <h2 className="text-[#0F0F0F] font-bold text-2xl text-center mx-auto">My Today Appointments</h2>
      <p className="text-base font-normal text-[#0F0F0F] text-center mx-auto mb-6">
        Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.
      </p>

      {appointments.map((lawyer) => (
        <div key={lawyer.id} className="card w-11/12 mx-auto bg-base-100 card-xl shadow-sm mb-6">
          <div className="card-body text-center">
            <div className="flex gap-4 justify-between items-center">
              <div className="text-left">
                <h2 className="rounded-3xl btn-active text-[#0F0F0F] font-semibold text-xl">
                  {lawyer.name}
                  <br />
                  <span className="text-gray-400">{lawyer.expertise}</span>
                </h2>
              </div>
              <button className="btn btn-soft btn-secondary rounded-3xl md:w-[30%]">
                Appointment Fee: {lawyer.consultationFee} Taka
              </button>
            </div>

            <div className="justify-center card-actions my-6">
              <button className="btn btn-outline btn-secondary text-[#FF0000] md:w-[100%] rounded-3xl mt-2">
                Cancel Appointment
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default About;

  