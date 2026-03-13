import React, { createContext, useState } from 'react';
import Grandpa from './Grandpa';

export const iPhoneContext = createContext('');
export const addFromDadContext = createContext(0);

const FamilyTree = () => {

    const [add, setAdd] = useState(0);




    const phone = 'Iphone 17 Pro'

    return (
        <div>

            <addFromDadContext.Provider value={[add, setAdd]}>
                <iPhoneContext.Provider value={phone}>
                    <Grandpa></Grandpa>


                </iPhoneContext.Provider>
            </addFromDadContext.Provider>
        </div>
    );
};

export default FamilyTree;