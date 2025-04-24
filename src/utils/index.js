import toast from 'react-hot-toast';

export const addAppointment = (lawyer) => {
  const appointments = JSON.parse(localStorage.getItem('appointments')) || [];

  const isExist = appointments.find(law => law.id === lawyer.id);
  if (isExist) {
    toast.error(' You already booked this lawyer!');
    return;
  }

  appointments.push(lawyer);
  localStorage.setItem('appointments', JSON.stringify(appointments));
  toast.success('Appointment scheduled successfully!');
};

export const getAppointment = () => {
  const appointments = localStorage.getItem('appointments');
  if (appointments) return JSON.parse(appointments);
  return [];
};

export const removeLawyer = id => {
  const appointments = getAppointment();
  const remainingAppointments = appointments.filter(lawyer => lawyer.id !== id);
  localStorage.setItem('appointments', JSON.stringify(remainingAppointments));
  toast.success('Appointment cancelled successfully!');
};
