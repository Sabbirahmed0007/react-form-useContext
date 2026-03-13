import React from 'react';
import UseInputField from '../../Hooks/UseInputField';

const HookForm = () => {
    const [name, nameOnchange] = UseInputField('');
    const [email, handleEmailOnchange] = UseInputField('');
    const [pass, handlePassOnchange] = UseInputField('');

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log('submitted', name);
        console.log(email);
        console.log(pass);     
    }


    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <input onChange={nameOnchange} type="text" name="name" id="" placeholder='Name' defaultValue={name}/>
                </div>
                <div>
                    <input onChange={handleEmailOnchange} defaultValue={email} type="email" name="email" id="" placeholder='email'/>
                </div>
                <div>
                    <input onChange={handlePassOnchange} defaultValue={pass} type="password" name="password" id=""  placeholder='password'/>
                </div>
                <div>
                    <button type='submit' className='btn'>Submit</button>
                </div>
            </form>
            
        </div>
    );
};

export default HookForm;