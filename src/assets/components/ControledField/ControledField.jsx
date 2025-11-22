import React, { useState } from "react";

const ControledField = () => {

    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleOnSubmit = (e) => {
        e.preventDefault();
        console.log('submitted');
        if (password.length < 6) {
            setError("Password Must be 6 charrecter.")
        }
        else {
            setError('')
        }
    }
    const handlePassword = (e) => {
        console.log(e.target.value);
        setPassword(e.target.value);

        // if (password.length < 6) {
        //     setError('Password must be at least 6 characters')
        // }
        // else {
        //     setError(' ')
        // }
    }
    return (
        <div>
            <form onSubmit={handleOnSubmit}>
                <input type="email" name="email" placeholder="Enter your Email..." required />
                <br />
                <input type="password" name="password" onChange={handlePassword} value={password} placeholder="Enter your Password..." required />
                <br />
                <input type="submit" value="Submit" />
            </form>

            <p style={{ color: 'red' }}>
                <small>{error}</small>
            </p>

        </div>
    );
};

export default ControledField;