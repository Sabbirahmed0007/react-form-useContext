import React, { useContext } from 'react';
import { addFromDadContext } from './FamilyTree';

const Dad = () => {

    const [add, setAdd] = useContext(addFromDadContext);

    const handleAddFromDad = () => {
        const money = add + 10000;

        setAdd(money);
    }

    return (
        <div>
            <div>Money: { add}</div>
            <div>
                <button onClick={handleAddFromDad} className='btn'>Add Money</button>
            </div>
        </div>
    );
};

export default Dad;