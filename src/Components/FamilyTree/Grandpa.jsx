

import React from 'react';
import Dad from './Dad';
import Uncle from './Uncle';
import Aunty from './Aunty';

const Grandpa = () => {
    return (
        <div>
            <h1>Grandpa</h1>
            <div>
                <Dad></Dad>
                <Uncle></Uncle>
                <Aunty></Aunty>
            </div>
        </div>
    );
};

export default Grandpa;