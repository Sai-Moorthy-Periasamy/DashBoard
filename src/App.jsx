import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter,Routes,Route } from 'react-router-dom'; 
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer'; 
import Home from './pages/home';
import User from './pages/user';
import Profile from './pages/profile';
import Settings from './pages/settings';
import Help from './pages/help';
function App(){
  return <>
  <BrowserRouter>
    <Navbar />
    <Sidebar />
    <Footer />
    <Routes>
      <Route path='/' element={<Home />}></Route>
      <Route path='/user' element={<User />}></Route>
      <Route path='/profile' element={<Profile />}></Route>
      <Route path='/setting' element={<Settings />}></Route>
      <Route path='/help' element={<Help />}></Route>
    </Routes>
  </BrowserRouter> 
  </>
}
export default App;