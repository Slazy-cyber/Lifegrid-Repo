
import { Route, Routes } from 'react-router'
import Homepage from './pages/Homepage'
import AdminSignup from './pages/AdminSignup'
import Notfound from './pages/Notfound'

const App = () => {
  return (

    <>
    
    <Routes>

<Route path='/' element={<Homepage/>} />
<Route path='/secure-console/register' element={<AdminSignup/>} />
<Route path='*' element={<Notfound/>} />

    </Routes>

    </>

  ) 
  
  // <Homepage />
}

export default App