import React from 'react';
import Cousine from './Cousine';

const Aunt = ({asset}) => {
    return (
        <div>
            <h2>Aunt</h2>
            <section className='flex'>
                <Cousine asset={asset} name="Tom tom"></Cousine>
                <Cousine name="Jo joo"></Cousine>
            </section>
        </div>
    );
};

export default Aunt;