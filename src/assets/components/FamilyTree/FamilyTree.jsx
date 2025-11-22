import React, { createContext, useState } from 'react';
import Grandpa from './Grandpa';
import './FamilyTree.css'

export const AssetContext = createContext('');
export const MoneyContext = createContext(0);

const FamilyTree = () => {
    const asset = 'diamond';
    const newAsset = 'gold';
    const [money, setMoney] = useState(0);
    return (
        <div className='family-tree'>
            <h2>Family Tree</h2>
            <h2>Total Family Money: {money}</h2>
            <MoneyContext value={[money, setMoney]}>
                <AssetContext.Provider value={newAsset} >
                    <Grandpa asset={asset}></Grandpa>
                </AssetContext.Provider>
            </MoneyContext>
        </div>
    );
};

export default FamilyTree;