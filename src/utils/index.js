
export const addAppointment = (lawyer) => {
    const appointments = JSON.parse(localStorage.getItem('appointments')) || [];

    const isExist = appointments.find(law => law.id === lawyer.id)
    if (isExist) return console.log('Already ADDed')

    appointments.push(lawyer);
    localStorage.setItem('appointments', JSON.stringify(appointments));
  };
  
  // get data appointments from localStorage
  export const getAppointment = () => {
    const appointments = localStorage.getItem('appointments');
    if (appointments) return JSON.parse(appointments);
    return [];
  };


  export const removeLawyer = id =>{
    const appointments = getAppointment()
    const remainingAppointments =appointments.filter(lawyer => lawyer.id !== id)
    localStorage.setItem('appointments', JSON.stringify(remainingAppointments));
  }
  