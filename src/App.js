import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';
import axios from 'axios'
import { NavLink } from 'react-router-dom';
import { Outlet } from 'react-router-dom';

function App() {
  
  return (
    <div className='container-fluid'>
      <div className='row justify-content-center'>
        <div className='col-sm-10 d-flex gap-5'>
            <NavLink to='home'>Home</NavLink>
            <NavLink to='paste'>paste</NavLink>
            <NavLink to='view'>view</NavLink>
        </div>
        <div className="col-md-10 border" style={{ height: "90vh" }}>
            <Outlet></Outlet>
          </div>
      </div>
    </div>
    
  );
}

export default App;
