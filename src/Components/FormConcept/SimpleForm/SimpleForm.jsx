import React from 'react';

const SimpleForm = () => {

    const handleSubmit = (e) => {
        e.preventDefault();
        const target = e.target;
        const name = target.name.value;
        const email = target.email.value;

        console.log(email, name);
        
        
        
    }

    return (
        <div>
            <form onSubmit={handleSubmit} action="" method="get">
                <input className='w-72 p-2 rounded-md my-1 bg-slate-700' type="text" name="name" id="" placeholder='Your name' /><br />
                <input className='w-72 p-2 rounded-md my-1 bg-slate-700' type="email" name="email" id="" placeholder='Your email' />
                <div>

                <button className='btn btn-warning' type='submit ' >Submit</button>
                </div>

            </form>
        </div>
    );
};

export default SimpleForm;