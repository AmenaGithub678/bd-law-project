import React, { useEffect, useState } from 'react';
import { getAppointment, removeLawyer } from '../utils';
import { BarChart, Bar, XAxis, YAxis, Cell } from 'recharts';

const getPath = (x, y, width, height) => (
  `M${x},${y + height}
   C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3} ${x + width / 2}, ${y}
   C${x + width / 2},${y + height / 3} ${x + 2 * width / 3},${y + height} ${x + width}, ${y + height}
   Z`
);

const TriangleBar = (props) => {
  const { fill, x, y, width, height } = props;
  return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
};

const colors = ['#facc15', '#f472b6', '#60a5fa', '#fb923c', '#34d399', '#f87171'];

const About = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    setAppointments(getAppointment());
  }, []);

  const handleCancel = (id) => {
    removeLawyer(id);
    setAppointments(prev => prev.filter(lawyer => lawyer.id !== id));
  };

  return (
    <div className="px-4 py-8 text-center mx-auto">
      {appointments.length > 0 ? (
        <div className="my-10">
          <h2 className="text-xl font-bold mb-4 text-center">Appointment Fee Overview</h2>
          <BarChart width={800} height={300} data={appointments}>
            <XAxis dataKey="name" />
            <YAxis />
            <Bar dataKey="appointmentFee" shape={<TriangleBar />}>
              {appointments.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </div>
      ) : (
        <div className="text-center mb-6">
          <p className="text-black text-4xl font-bold mb-4">You have not booked any appointment yet.</p>
          <p className="mb-6 text-gray-600 text-xl">Our platform connects you with verified, experienced Lawyers.</p>
          <button
            onClick={() => window.location.href = '/'}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-full"
          >
            Book an Appointment
          </button>
        </div>
      )}

     
      {appointments.length > 0 && (
        <>
          <h2 className="text-2xl font-bold mb-4">My Today Appointments</h2>
          <p className="mb-6 text-gray-600">Our platform connects you with verified, experienced Lawyers.</p>
        </>
      )}

      <div>
        {appointments.map(lawyer => (
          <div key={lawyer.id} className="bg-white p-4 rounded-xl shadow-md border border-dashed border-gray-300 mb-5">
            <div className="flex justify-between">
              <div>
                <h2 className="text-lg font-bold">{lawyer.name}</h2>
                <p className="text-sm text-gray-500">{lawyer.expertise}</p>
              </div>
              <div className="text-sm text-gray-600">
                Appointment Fee: {lawyer.consultationFee} Taka
              </div>
            </div>
            <button
              onClick={() => handleCancel(lawyer.id)}
              className="mt-4 w-full border-2 border-red-500 text-red-500 font-semibold py-2 rounded-full hover:bg-red-50 transition-all"
            >
              Cancel Appointment
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
