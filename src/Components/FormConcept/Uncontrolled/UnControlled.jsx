import React, { useRef } from 'react';

const UnControlled = () => {

    const nameRef = useRef('');
    const emailRef = useRef('');
    const passRef = useRef('');


    const handleSubmit = (e) => {
        e.preventDefault();

        
        const email = emailRef.current.value;
        const password = passRef.current.value;
        const name = nameRef.current.value;

        console.log(name, email, password);
        
        

    }


    return (
        <div>
            <form onSubmit={handleSubmit} >
                <div>

                <input ref={nameRef} className='w-72 bg-slate-800 p-2 rounded-md my-1' type="text" name="name" id="" placeholder='Your name' />
                </div>
                <div>

                    <input ref={emailRef} className='w-72 bg-slate-800 p-2 rounded-md my-1' type="email" name="email" id="" placeholder='Your email' required />
                </div>
                <div>

                    <input ref={passRef} className='w-72 bg-slate-800 p-2 rounded-md my-1' type="password" name="password" id="" placeholder="Password"  required />
                </div>
                <div>
                    <button className='btn' type='submit'>submit </button>
                </div>
            </form>
        </div>
    );
};

export default UnControlled;