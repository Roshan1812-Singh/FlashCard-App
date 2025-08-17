import React from 'react'
import { Route, Routes } from 'react-router-dom';
import Home from '../pages/Home';
import OAuthSignInPage from '../components/SignIn/SignIn';


const Routing = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/signin' element={<OAuthSignInPage />} />
      </Routes>
    </div>
  )
}

export default Routing
