import { useState } from 'react';
import './App.css'
import Header from './components/Header';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Profile from './components/Profile';
import Login from './components/Login';

function App() {

  return (
    <div className='app-container'>
       <BrowserRouter>
      <Header/>

     
        <Routes>
          <Route path='/' element={<Login/>}></Route>
          <Route path='/profile' element={<Profile/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
