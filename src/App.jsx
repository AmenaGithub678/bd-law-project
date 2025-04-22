import { Outlet } from 'react-router'
import './App.css'
function App() {

  return (
    <>
      <h1>Navbar</h1>
      <Outlet/>
     <p>Footer</p>
    </>
  )
}

export default App
