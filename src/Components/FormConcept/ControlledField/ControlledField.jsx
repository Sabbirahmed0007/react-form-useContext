import React, { useState } from 'react';

const ControlledField = () => {

    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');

      


    const handleSubmit = (e) => {
        e.preventDefault();

        console.log(name, email, password);
        
        
    }

    const handleName = (e) => {
        setName(e.target.value);
        
    }

    const handlePassword = (e) => {
        console.log(e.target.value);
        
        if (password.length < 5) {
            setError('Password is not valid. It must be 6 characters or above');
        }
        else {
            
            setError('');
        }
        setPassword(e.target.value);
    }



    const handleEmailChange = (e) => {

        setEmail(e.target.value);
        
    }
    



    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>

                <input className='w-72 bg-slate-800 p-2 rounded-md my-1' type="text" name="name" id="" placeholder='Your name' onChange={handleName} defaultValue={name} required/>
                </div>
                <div>

                <input className='w-72 bg-slate-800 p-2 rounded-md my-1' type="email" name="email" id="" placeholder='Your email' onChange={handleEmailChange} defaultValue={email} required />
                </div>
                <div>

                <input className='w-72 bg-slate-800 p-2 rounded-md my-1' type="password" name="password" id="" placeholder='*********' onChange={handlePassword} defaultValue={password}  required/>
                </div>
                <div>
                    <button className='btn' type='submit'>submit </button>
                </div>
            </form>
            <p>
                <span className='text-red-600'>{error}</span>
            </p>
        </div>
    );
};

export default ControlledField;