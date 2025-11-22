import React, { useRef, useState } from 'react';

const UnControlledField = () => {
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    
    const emailRef = useRef('');
    const passwordRef = useRef('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(emailRef.current.value);
        const eemail = emailRef.current.value;
        const ppassword = passwordRef.current.value;
        console.log(eemail, ppassword);

        setEmail(eemail);
        setPassword(ppassword);
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input ref={emailRef} type="email" name="" />
                <br />
                <input ref={passwordRef} type="password" name="" />
                <br />
                <input type="submit" value="Submit" />

            </form>
            <ul>
                <li>{email}</li>
                <li>{password}</li>
            </ul>
        </div>
    );
};

export default UnControlledField;