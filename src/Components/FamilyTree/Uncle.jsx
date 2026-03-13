import React, { useContext } from 'react';
import { iPhoneContext } from './FamilyTree';

const Uncle = () => {
    const phone = useContext(iPhoneContext)
    return (
        <div>
            <h1>Uncle uses { phone}</h1>
        </div>
    );
};

export default Uncle;