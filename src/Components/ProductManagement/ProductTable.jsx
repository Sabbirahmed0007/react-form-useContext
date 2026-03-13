import React from 'react';

const ProductTable = ({ newProducts }) => {

    


    return (
        <div className='w-11/12 mx-auto'>
            <table className='w-full text-center border'>
                <thead>
                    <tr>
                        <th>No.</th>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        newProducts.map((product, index) => <tr key={index} className='border border-slate-500 p-2'>
                            <td>{ index+1}</td>
                            <td>{ product.name}</td>
                            <td>{ product.price}</td>
                            <td>{ product.quantity}</td>
                            <td><button>Delete</button></td>
                        </tr>)
                    }
                </tbody>
            </table>
        </div>
    );
};

export default ProductTable;