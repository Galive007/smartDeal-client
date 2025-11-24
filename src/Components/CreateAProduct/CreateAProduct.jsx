// import axios from 'axios';
import React from 'react';
import { Link, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import useAuth from '../Hooks/useAuth';
import useAxiosSecure from '../Hooks/useAxiosSecure';
// import useAxios from '../Hooks/useAxios';


const CreateAProduct = () => {
    const navigate = useNavigate()

    const { user } = useAuth()
    // const  axiosInstance  = useAxios()
    // console.log(user);
    const axiosSecure=useAxiosSecure()


    const handleCreateAProduct = (e) => {
        e.preventDefault()
        // console.log('clicked');
        const title = e.target.title.value
        const category = e.target.category.value
        const price_min = e.target.min_price.value
        const price_max = e.target.max_price.value
        const condition = e.target.condition.value
        const usage_time = e.target.usage_time.value
        const image = e.target.product_image.value
        // const seller_email = e.target.seller_email.value
        // const seller_name = e.target.seller_name.value
        const seller_contact = e.target.seller_contact.value
        // const seller_image = e.target.seller_image.value
        const location = e.target.location.value
        const description = e.target.description.value
        const created_at = new Date()


        const newProduct = {
            title, category, price_min, price_max, condition, usage_time, image, description, location,
            seller_image: user.photoURL,
            seller_contact,
            email: user.email,
            seller_name: user.displayName, created_at
        }
        // console.log(newProduct);

        // axios.post('http://localhost:3000/products', newProduct)
        //     .then(data => {
        //         // console.log(data);
        //         if (data.data.insertedId) {
        //             Swal.fire({
        //                 title: "Successfully Created",
        //                 icon: "success",
        //                 draggable: true
        //             });
        //             navigate('/')
        //         }
        //     })

        // use hook
        // axiosInstance.post('/products', newProduct)
        //     .then(data => {
        //         // console.log(data);
        //         if (data.data.insertedId) {
        //             Swal.fire({
        //                 title: "Successfully Created",
        //                 icon: "success",
        //                 draggable: true
        //             });
        //             navigate('/')
        //         }
        //     })
        axiosSecure.post('/products', newProduct)
        .then(data => {
                // console.log(data);
                if (data.data.insertedId) {
                    Swal.fire({
                        title: "Successfully Created",
                        icon: "success",
                        draggable: true
                    });
                    navigate('/')
                }
                
            })
    }



    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">

            {/* Back */}
            <div className="w-full max-w-4xl mb-6">
                <Link to='/myProducts' className="text-sm text-gray-500 hover:text-gray-700 flex items-center">
                    ← Back To Products
                </Link>
            </div>

            {/* Form Box */}
            <div className="bg-white shadow-lg rounded-lg p-10 w-full max-w-4xl">
                <h2 className="text-3xl font-bold text-center mb-10">
                    Create <span className="gradient-text">A Product</span>
                </h2>

                <form onSubmit={handleCreateAProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Title */}
                    <div>
                        <label className="label">Title</label>
                        <input name="title" type="text" placeholder="e.g. Yamaha Fz Guitar for Sale" className="input" />
                    </div>

                    {/* Category */}
                    <div>
                        <label className="label">Category</label>
                        <select name="category" className="input">
                            <option>Select a Category</option>
                            <option>Old Product</option>
                            <option>New Product</option>
                        </select>
                    </div>

                    {/* Min Price */}
                    <div>
                        <label className="label">Min Price You Want to Sale ($)</label>
                        <input name="min_price" type="number" step="0.01" placeholder="e.g. 18.5" className="input" />
                    </div>

                    {/* Max Price */}
                    <div>
                        <label className="label">Max Price You Want to Sale ($)</label>
                        <input name="max_price" type="number" step="0.01" placeholder="Optional (default = Min Price)" className="input" />
                    </div>

                    {/* Product Condition */}
                    <div className="col-span-2">
                        <label className="label">Product Condition</label>
                        <div className="flex items-center gap-6 mt-2">
                            <label className="flex items-center gap-2">
                                <input name="condition" type="radio" value="Brand New" defaultChecked /> Brand New
                            </label>
                            <label className="flex items-center gap-2">
                                <input name="condition" type="radio" value="Used" /> Used
                            </label>
                        </div>
                    </div>

                    {/* Product Usage Time */}
                    <div>
                        <label className="label">Product Usage Time</label>
                        <input name="usage_time" type="text" placeholder="e.g. 1 year 3 months" className="input" />
                    </div>

                    {/* Product Image URL */}
                    <div className="col-span-2">
                        <label className="label">Product Image URL</label>
                        <input name="product_image" type="url" placeholder="https://..." className="input" />
                    </div>

                    {/* Seller Name */}
                    <div>
                        <label className="label">Seller Name</label>
                        <input name="seller_name" type="text" placeholder="e.g. Artisan Roasters" className="input" defaultValue={user.displayName} readOnly />
                    </div>

                    {/* Seller Email */}
                    <div>
                        <label className="label">Seller Email</label>
                        <input name="seller_email" type="email" placeholder="e.g. seller@gmail.com" className="input" defaultValue={user.email} readOnly />
                    </div>

                    {/* Seller Contact */}
                    <div>
                        <label className="label">Seller Contact</label>
                        <input name="seller_contact" type="text" placeholder="e.g. +1-555-1234" className="input" />
                    </div>

                    {/* Seller Image URL */}
                    <div>
                        <label className="label">Seller Image URL</label>
                        <input name="seller_image" type="url" placeholder="https://..." className="input" defaultValue={user.photoURL} readOnly />
                    </div>

                    {/* Location */}
                    <div className="col-span-2">
                        <label className="label">Location</label>
                        <input name="location" type="text" placeholder="City, Country" className="input" />
                    </div>

                    {/* Description */}
                    <div className="col-span-2">
                        <label className="label">Simple Description About Your Product</label>
                        <textarea
                            name="description"
                            placeholder="e.g. I bought this product 3 months ago..."
                            className="input h-28"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="col-span-2 mt-4 bg-gradient-to-r from-purple-600 to-indigo-500 text-white py-3 rounded-lg font-semibold hover:opacity-90"
                    >
                        Create A Product
                    </button>

                </form>
            </div>
        </div>
    );
};

export default CreateAProduct;