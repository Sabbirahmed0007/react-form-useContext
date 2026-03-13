import React, { useState } from 'react';
import ProductForm from './ProductForm';
import ProductTable from './ProductTable';

const ProductManagement = () => {


    const [newProducts, setNewProduct] = useState([]);

    console.log(newProducts);

    const handleAddProduct = (newProduct) => {
        const newAddProducts = [...newProducts, newProduct];

        setNewProduct(newAddProducts);
    }


    

    return (
        <div>
            <ProductForm handleAddProduct={handleAddProduct}></ProductForm>
            <h1>New Product: {newProducts.length}</h1>
            
            <div>
            
               <ProductTable newProducts={newProducts}></ProductTable>
            </div>
        </div>
    );
};

export default ProductManagement;