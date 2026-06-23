
import WeatherDashboard from './pages/weather-dashboard'
import City from './pages/city'
import { createBrowserRouter } from 'react-router-dom';
import { RouterProvider } from 'react-router-dom';


function App() {

  const router = createBrowserRouter([
      
        { path: "/", element: <WeatherDashboard /> },
        { path: "/city/:cityName", element: <City /> }
  ],);



  return (<>
   <RouterProvider router={router} />
  </>
  )
}

export default App
