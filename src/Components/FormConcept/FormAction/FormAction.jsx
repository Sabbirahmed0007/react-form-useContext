import React from 'react';

const FormAction = () => {


    const handleFormAction = (formData) => {
        console.log(formData);
        const name = formData.get('name');
        const email = formData.get('email');
        console.log(name, email);
        
        
        
    }


    return (
        <div>
            <form action={handleFormAction}>
                <input className='w-72 bg-slate-800 p-2 rounded-md my-1' type="text" name="name" id="" placeholder='Your name'/>
                <input className='w-72 bg-slate-800 p-2 rounded-md my-1'  type="email" name="email" id="" placeholder='Your email' />
                <div>
                    <button className='btn' type='submit'>submit </button>
                </div>
            </form>
        </div>
    );
};

export default FormAction;