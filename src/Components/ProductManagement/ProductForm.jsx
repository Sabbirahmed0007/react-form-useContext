import React, { useState } from 'react';

const ProductForm = ({ handleAddProduct }) => {


    const [error, setError] = useState('');

    




    const handleCreateProduct = (e) => {
        e.preventDefault();
        const target = e.target;

        const name = target.name.value;
        const price = target.price.value;
        const quantity = target.quantity.value;

        // console.log(name, price, quantity);

        // Validation

        if (name.length === 0) {
            setError('Please Provide a product name');
            return;
        }
        else if (price.length === 0) {
            setError('Please Provide the price of the product');
            return;
        }
        else if (price < 0) {
            setError("Price can't be negative ");
            return;
        }
        else {
            setError('');
        }

        const newAddProduct = {
            name: name,
            price: price,
            quantity:quantity,
        }

        
            
            handleAddProduct(newAddProduct);
        

        console.log(newAddProduct);
        
        


    }


    return (
        <div> 


            <div className='border border-slate-500 p-4 box-border w-4/5 mx-auto rounded-md'>
                <div>
                    <h1 className='text-3xl font-semibold text-center mb-3'>Add A Product</h1>
                </div>
                <form onSubmit={handleCreateProduct}>
                    <div>
                        <input className='w-11/12 mx-auto p-2 bg-slate-600 rounded-md my-2' type="text" name="name" id="" placeholder="Product's Name" />
                    </div>
                    <div>
                        <input className='w-11/12 mx-auto p-2 bg-slate-600 rounded-md my-2' type="text" name="price" id="" placeholder="Product's Price" />
                    </div>
                    <div>
                        <input className='w-11/12 mx-auto p-2 bg-slate-600 rounded-md my-2' type="text" name="quantity" id="" placeholder="Product's Quantity" />
                    </div>
                    <div className='text-center my-3'>
                        <button className='btn'>Add Product</button>
                    </div>
                </form>
                <div>
                    <small className='text-red-500'>{ error}</small>
                </div>
            </div>
        </div>
    );
};

export default ProductForm;