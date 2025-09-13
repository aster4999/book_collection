import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import React from 'react';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const App = () => {
  const[users, setUsers] = useState([]);
  const[loading, setLoading] = useState(true);
  useEffect(() => {
    axios.get('https://script.google.com/macros/s/AKfycbzVCC93V8GClQGNRJIBRH7CeBG9vzxE5zvfc280D8oH78BJQwKMZ9X3ddQo_r7u4uzX/exec')
    .then(Response => {
      setUsers(Response.data);
      setLoading(false);
    })
    .catch(error => {
      console.log(error);
      setLoading(false);
    })
  }, []);
  if(loading){
    return <h1 className='text-center'>Loading...</h1>
  }
  console.log(users);
  return (
    <>
      <div className='container'>
        <h3 className='text-center my-3'>Book Collection</h3>
        <div className='row'>

          {users.map((user) => 
          <div key={user.dl} className='col-lg-4 col-md-4 col-sm-6'>
            <div class="card">
            <img src={user.icon} class="card-img-top"/>
            <div class="card-body text-center">
              <h5 class="card-title">Book Name: {user.name}</h5>
              <p class="card-text">Page: {user.page} </p>
              <p class="card-text">Size: {user.mb} </p>
              <a href={user.read} class="btn btn-primary me-3">Read</a>
              <a href={user.down} class="btn btn-primary">Download</a>
            </div>
          </div>
         

          </div>
           )}
        </div>

      </div>
    </>
  );
}

export default App
