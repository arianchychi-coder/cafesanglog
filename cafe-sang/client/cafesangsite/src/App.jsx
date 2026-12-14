import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import NotFound from './pages/Notfind/Notfind'
import Products from './pages/Products/Products'
import AboutUs from './pages/AboutUs/AboutUs'
import StoneProductDetails from './pages/Products/StoneProductDetails/StoneProductDetails'
import Call from './pages/CallUs/Call'
import AuthPage from './pages/AuthPage/AuthPage'
import RegisterForm from './pages/AuthPage/RegisterForm/RegisterForm'
import LoginForm from './pages/AuthPage/LoginForm/LoginForm'
import AccountLayout from './pages/Profile/layouts/AccountLayout'
import Dashboard from './pages/Profile/Dashboard/Dashboard'
import Orders from './pages/Profile/Orders/Orders'
import OrderDetails from './pages/Profile/OrderDetails/OrderDetails'
import Favorites from './pages/Profile/Favorites/Favorites'
import Addresses from './pages/Profile/Addresses/Addresses'
import Profile from './pages/Profile/Profile/Profile'
import SellerApplication from './pages/Profile/SellerApplication/SellerApplication'
import Comingsoon from "./componnets/Comingsoon/ComingSoonPage"
import Admin from './pages/Admin/Admin'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path='/products' element={<Products/>}/>
      <Route path='/aboutus' element={<AboutUs/>}/>
      <Route path='/stonproductsdetails' element={<StoneProductDetails/>}/>
      <Route path='/authpage' element={<AuthPage/>}/>
      <Route path='/callus' element={<Call/>}/>
      <Route path="/authpage" element={<AuthPage />} />
      <Route path="/register" element={<AuthPage />} />
      <Route path="/login" element={<AuthPage />} />
      <Route path="/forgot-password" element={<AuthPage />} />
      <Route path='/coming-soon' element={<Comingsoon/>}/>

      {/* پنل کاربری */}
      <Route path='/account' element={<AccountLayout/>}>
        <Route index element={<Dashboard/>}/>

        <Route path='orders' element={<Orders/>}/>

        <Route path='orders/:orderId' element={<OrderDetails/>}/>

        <Route path='favorites' element={<Favorites/>}/>

        <Route path='addresses' element={<Addresses/>}/>

        <Route path='profile' element={<Profile/>}/>

        <Route path='seller' element={<SellerApplication/>}/>
      </Route>


      <Route path='/admin' element={<Admin/>}/>

       {/* تمام آدرس‌های تعریف‌نشده */}
        <Route path='*' element={<NotFound/>}/>
    </Routes>
  )
}

export default App