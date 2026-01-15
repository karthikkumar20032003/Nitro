import React from 'react'

export default function Workersignup() {
  return (
     <div className='vh-100 d-flex justify-content-center align-items-center'>
      <div className='card p-3 border-light'>
        <div className='row'>
            <div className='col-6'>
        <div className='mb-3 text-center'>
            <h1>Sign Up</h1>
        </div>
        <div className="mb-3">
  <label for="Phone" className="form-label">Phone Number</label>
 <input type="tel" className="form-control" id="Phone" placeholder="Phone Number" pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" required />
</div>
        <div className="mb-3">
  <label for="password" className="form-label">Password</label>
 <input type="password" className="form-control" id="password" placeholder="Password"  required />
</div>
<div className='mb-3 text-center'>
    <button>Login IN</button>
</div>
<div className='text-center'>
    <p>Don't Have Account? <a href='/workersignup'>Signup</a></p>
</div>
</div>
 <div className="col-6 text-center">
            <img
              src="/login.jpg"
              alt="Login"
              className="img-fluid w-100 h-100"
              style={{ maxWidth: "400px" }}
            />
          </div>
</div>
      </div>
    </div>
  )
}
