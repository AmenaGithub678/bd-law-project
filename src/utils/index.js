// Save a new lawyer to localStorage
export const addAppointment = (lawyer) => {
    const appointments = JSON.parse(localStorage.getItem('appointments')) || [];

    const isExist = appointments.find(law => law.id === lawyer.id)
    if (isExist) return console.log('Already ADDed')

    appointments.push(lawyer);
    localStorage.setItem('appointments', JSON.stringify(appointments));
  };
  
  // Retrieve all appointments from localStorage
  export const getAppointment = () => {
    const appointments = localStorage.getItem('appointments');
    if (appointments) return JSON.parse(appointments);
    return [];
  };
  