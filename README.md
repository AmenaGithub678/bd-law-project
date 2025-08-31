
# ⚖️ LawBd – Lawyer Appointment Booking Application


LawBd is a React-based web application where users can explore lawyer profiles, view details, and book appointments. Bookings are persisted using localStorage and visualized with charts. The application also includes blogs, custom error handling, and smooth user experience with loaders and toast notifications.


## 📌 Main Features


🧭 Navbar (Visible on All Pages)

Displays site logo & name.

Includes 4 navigation menu items .

Button aligned to the right.

Visible on all pages including error page.

🦶 Footer (Not Visible on Error Page)

Center-aligned logo.

Navigation menu items .

3 social media icons → link to personal profiles.

Hidden on 404 page.

🏠 Homepage

🎯 Banner Section

Center-aligned heading with description.

Background image as per Figma.

⚖️ Lawyers Section

Section heading , description.

Each Lawyer Card includes:

Image, Name, Speciality, Experience, License Number .

“View Details” button → Navigates to Lawyer Details Page.

Show All button → show all lawyers Informations.

🏆 Success Section

Icon

Animated Counter (react-countup)

Title

👨‍⚖️ Lawyer Details Page

Title: “Lawyer’s Profile Details” .

Profile Card shows:

Image, Name, Speciality, Experience, Fee.

Availability .

Appointment Card with:

Availability badge

“Book Now” button.

🧾 Booking Logic

If not already booked:

Create appointment

Show success toast with lawyer’s name

Redirect to Bookings page

If already booked:

Show error toast

Prevent duplicate booking

📅 Bookings Page

Displays all booked appointments in 1-column card format:

Lawyer Name

Fee

Speciality

Cancel Button

If no appointments:

Show “No Appointments” heading

Show button → return to Homepage

Cancel button: removes appointment & updates total.

Persistent storage: Bookings remain after reload (via localStorage).

📚 Blogs Page

Custom blog page with articles answering:

What is useState and how does it work in React?

What is the purpose of useEffect in React?

What is a custom hook in React and when should you use one?

Difference between controlled and uncontrolled components. Which one is better?

Tell us something about useFormStatus() in React.

❌ Error Page (404)

Custom design for invalid routes.

Must include Navbar (but no footer).

Contains a button → Redirects to Homepage.

⚔️ Challenge Features

✔️ 📊 Recharts Integration – Visualize booked lawyer fees.

Cancelling an appointment updates the chart.

Chart hidden if no appointments exist.

✔️ 🔢 Counting Animation – react-countup used on Homepage success section.

✔️ ➤ Invalid Dynamic Routes – Visiting /lawyer/invalid-id shows error message.

✔️ ➤ Redirection & Loading States –

Show loader during route change.

App should not crash on reload.

Show fallback loader while fetching data.
## 🛠️ Tech Stack

React.js

React Router DOM (routing & navigation)

React Toastify (notifications)

React CountUp (animated numbers)

Recharts (visualization)

LocalStorage (data persistence)

Tailwind CSS / DaisyUI (UI styling)
## Documentation

[Client_Side_Link](https://github.com/AmenaGithub678/bd-law-project)

[LIVE DEMO](https://joyful-clafoutis-6e843e.netlify.app/)
