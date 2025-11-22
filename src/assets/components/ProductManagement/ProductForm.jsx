import React from 'react';

const ProductForm = ({ handleAddProduct }) => {
    const handleOnSubmit = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const price = e.target.price.value;
        const quantity = e.target.quantity.value;

        console.log(name, price, quantity);
        const newProduct = {
            name,
            price,
            quantity
        }

        

        handleAddProduct(newProduct);

        // Clean after Submit
        e.target.reset();



    }

    return (
        <div onSubmit={handleOnSubmit}>
            <h2>Add a Product</h2>
            <form>
                <input type="text" name='name' placeholder='Enter name here...' />
                <br />
                <input type="text" name='price' placeholder='Price...' />
                <br />
                <input type="text" name='quantity' placeholder='Quantity...' />
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default ProductForm;