const FormAction = () => {
    const handleFormAction = (formData) => {
        console.log(formData.get('name'));
        console.log(formData.get('email'));
    }
    return (
        <div>
            <form action={handleFormAction}>
                <input type="text" name="name" placeholder="Enter your name here..." />
                <br />
                <input type="email" name="email" placeholder="Enter your email here..." />
                <br />
                <input type="submit" value="Sumbit" />
            </form>
        </div>
    );
};

export default FormAction;