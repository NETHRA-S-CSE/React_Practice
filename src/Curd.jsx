import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/products';

function getErrorMessage(error, fallback) {
    const responseMessage = error.response?.data?.message;
    return typeof responseMessage === 'string' ? responseMessage : fallback;
}

function Curd() {
    const [products, setProducts] = useState(null);
    const [name, setName] = useState('');
    const [address, setAddress] = useState('');
    const [editId, setEditId] = useState(null);
    const [searchId, setSearchId] = useState('');
    const [searchedProduct, setSearchedProduct] = useState(null);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        let active = true;
        axios.get(API_URL).then((response) => {
            if (active) setProducts(response.data);
        }).catch((requestError) => {
            if (!active) return;
            setProducts([]);
            setError(getErrorMessage(requestError, 'Unable to load products.'));
        });

        return () => {
            active = false;
        };
    }, []);

    async function handleSubmit(event) {
        event.preventDefault();
        const product = { name: name.trim(), address: address.trim() };
        if (!product.name || !product.address) return;

        setError('');
        setMessage('');
        try {
            if (editId === null) {
                const response = await axios.post(API_URL, product);
                setProducts((current) => [...current, response.data]);
                setMessage('Product added successfully.');
            } else {
                const response = await axios.put(`${API_URL}/${editId}`, product);
                setProducts((current) => current.map((item) =>
                    item.id === editId ? response.data : item
                ));
                setMessage('Product updated successfully.');
            }
            resetForm();
        } catch (requestError) {
            setError(getErrorMessage(requestError, 'Unable to save product.'));
        }
    }

    function editProduct(product) {
        setName(product.name ?? '');
        setAddress(product.address ?? '');
        setEditId(product.id);
        setMessage('');
        setError('');
    }

    function resetForm() {
        setName('');
        setAddress('');
        setEditId(null);
    }

    async function deleteProduct(id) {
        setError('');
        setMessage('');
        try {
            await axios.delete(`${API_URL}/${id}`);
            setProducts((current) => current.filter((product) => product.id !== id));
            if (editId === id) resetForm();
            if (searchedProduct?.id === id) setSearchedProduct(null);
            setMessage('Product deleted successfully.');
        } catch (requestError) {
            setError(getErrorMessage(requestError, 'Unable to delete product.'));
        }
    }

    async function findProduct(event) {
        event.preventDefault();
        setError('');
        setMessage('');
        setSearchedProduct(null);
        try {
            const response = await axios.get(`${API_URL}/${searchId}`);
            setSearchedProduct(response.data);
        } catch (requestError) {
            setError(getErrorMessage(requestError, 'Product not found.'));
        }
    }

    return (
        <section className="page-card">
            <h1>Product management</h1>

            <form className="crud-form product-form" onSubmit={handleSubmit}>
                <input
                    aria-label="Product name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Product name"
                    required
                />
                <input
                    aria-label="Product address"
                    value={address}
                    onChange={(event) => setAddress(event.target.value)}
                    placeholder="Product address"
                    required
                />
                <button type="submit">{editId === null ? 'Add product' : 'Update product'}</button>
                {editId !== null && (
                    <button type="button" className="secondary-button" onClick={resetForm}>
                        Cancel
                    </button>
                )}
            </form>

            <form className="product-search" onSubmit={findProduct}>
                <label htmlFor="product-id">Get product by ID</label>
                <input
                    id="product-id"
                    type="number"
                    min="1"
                    value={searchId}
                    onChange={(event) => setSearchId(event.target.value)}
                    placeholder="Product ID"
                    required
                />
                <button type="submit">Find product</button>
            </form>

            {error && <p className="crud-error" role="alert">{error}</p>}
            {message && <p className="crud-message" role="status">{message}</p>}

            {searchedProduct && (
                <div className="product-result" aria-live="polite">
                    <strong>Product #{searchedProduct.id}</strong>
                    <span>{searchedProduct.name}</span>
                    <span>{searchedProduct.address}</span>
                </div>
            )}

            {products === null ? (
                <p>Loading products...</p>
            ) : (
                <table className="crud-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Address</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.length === 0 ? (
                            <tr>
                                <td colSpan="4">No products found.</td>
                            </tr>
                        ) : products.map((product) => (
                            <tr key={product.id}>
                                <td>{product.id}</td>
                                <td>{product.name}</td>
                                <td>{product.address}</td>
                                <td className="product-actions">
                                    <button type="button" onClick={() => editProduct(product)}>
                                        Edit
                                    </button>
                                    <button
                                        type="button"
                                        className="secondary-button"
                                        onClick={() => deleteProduct(product.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </section>
    );
}

export default Curd;
