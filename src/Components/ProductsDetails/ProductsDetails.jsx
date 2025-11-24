import React, { useContext, useEffect, useRef, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import MyContainer from '../MyContainer/MyContainer';
import { AuthContext } from '../../Contexts/AuthContext';
import { toast } from 'react-toastify';
import BidsTable from './BidsTable';
// import axios from 'axios';


const ProductsDetails = () => {
    const { user } = useContext(AuthContext)
    
    // console.log(user);
    const [bids, setBids] = useState([])



    const product = useLoaderData()

    // console.log(product);
    const { _id, title, category, image, price_min, price_max, created_at, seller_name, email, location, seller_contact, status, description, usage, condition } = product
    const bidModalRef = useRef(null)

    // reach product bids from api
    // useEffect(() => {
    //     axios.get(`http://localhost:3000/products/bids/${_id}`)
    //     .then(data=>{
    //         console.log('After axios get: ',data.data);
    //         setBids(data.data)
    //     })

    // }, [_id])
    
    useEffect(() => {
        fetch(`http://localhost:3000/products/bids/${_id}`, {
            headers: {
                authorization: `bearer ${user.accessToken}`
            }
        })
            .then(res => res.json())
            .then(data => {
                console.log('Bids for this products', data);
                setBids(data)
            })
    }, [_id, user])

    const handleBidModal = () => {
        bidModalRef.current.showModal()
    }

    const handleBidSubmit = (e) => {
        e.preventDefault()
        // console.log('clicked');
        const name = e.target.name.value
        const email = e.target.email.value
        const proPhoto = e.target.productPhoto.value
        const photo = e.target.photo.value
        const bid = e.target.bid.value
        console.log({ _id, name, email, bid, photo, proPhoto });

        const newBid = {
            product: _id,
            productTitle: title,
            buyer_name: name,
            buyer_photo: photo,
            buyer_email: email,
            bid_price: bid,
            status: 'pending'
        }
        fetch('http://localhost:3000/bids', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(newBid)
        })
            .then(res => res.json())
            .then(data => {
                if (data.insertedId) {
                    toast.success('Bid successfully')
                    // console.log('After Placing Bids', data);
                    bidModalRef.current.close()
                    newBid._id = data.insertedId
                    const newBids = [...bids, newBid]
                    newBids.sort((a, b) => b.bid_price - a.bid_price)
                    setBids(newBids)
                }
            })

    }




    return (
        <MyContainer>
            <div className="max-w-5xl mx-auto p-6">
                {/* Back Link */}
                <Link to='/' className="text-sm text-gray-500 mb-4 cursor-pointer hover:underline">
                    ← Back To Products
                </Link>

                {/* Product Title */}
                <h1 className="text-3xl font-semibold mb-2">{title}</h1>
                <p className="text-sm text-purple-500 font-medium mb-4">{category}</p>

                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Image Section */}
                    <div className="flex-1 aspect-square flex items-center justify-center rounded-lg">
                        <img src={image} alt="" />
                    </div>

                    {/* Right Section */}
                    <div className="flex-1 space-y-4">
                        {/* Price */}
                        <div className="p-4 border rounded-lg">
                            <h2 className="text-xl font-semibold text-green-600">${price_min} - {price_max}</h2>
                            <p className="text-gray-500 text-sm">Price starts from</p>
                        </div>

                        {/* Product Details */}
                        <div className="p-4 border rounded-lg">
                            <h3 className="font-semibold mb-2">Product Details</h3>
                            <p className="text-sm text-gray-600">
                                <strong>Product ID:</strong> {_id}
                            </p>
                            <p className="text-sm text-gray-600">
                                <strong>Posted:</strong> {created_at}
                            </p>
                        </div>

                        {/* Seller Info */}
                        <div className="p-4 border rounded-lg">
                            <h3 className="font-semibold mb-2">Seller Information</h3>
                            <p className="text-sm text-gray-700">
                                <strong>Name:</strong> {seller_name}
                            </p>
                            <p className="text-sm text-gray-700">
                                <strong>Email:</strong> {email}
                            </p>
                            <p className="text-sm text-gray-700">
                                <strong>Location:</strong> {location}
                            </p>
                            <p className="text-sm text-gray-700">
                                <strong>Contact:</strong> {seller_contact}
                            </p>
                            <p className="text-sm text-gray-700 flex items-center">
                                <strong>Status:</strong>{" "}
                                <span className="ml-2 text-yellow-500 bg-yellow-100 px-2 py-1 rounded-md text-xs font-medium">
                                    {status}
                                </span>
                            </p>
                        </div>

                        {/* Buy Button */}
                        <button onClick={handleBidModal} className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white py-3 rounded-lg hover:opacity-90 transition">
                            I Want Buy This Product
                        </button>

                        {/* for modal */}

                        <dialog ref={bidModalRef} className="modal modal-bottom sm:modal-middle">
                            <div className="modal-box">
                                <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-md p-8">
                                    <h2 className="text-center text-2xl font-semibold text-gray-800 mb-8">
                                        Give Seller Your Offered Price
                                    </h2>

                                    <form className="space-y-5" onSubmit={handleBidSubmit}>
                                        <div>
                                            <img src={image} name='productPhoto' alt="" />
                                        </div>
                                        {/* Buyer Name & Email */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm text-gray-600 mb-1">Buyer Name</label>
                                                <input defaultValue={user?.displayName} readOnly
                                                    name='name'
                                                    type="text"
                                                    placeholder="Your name"
                                                    className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm text-gray-600 mb-1">Buyer Email</label>
                                                <input defaultValue={user?.email} readOnly
                                                    type="email"
                                                    name='email'
                                                    placeholder="Your Email"
                                                    className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                                                />
                                            </div>
                                        </div>

                                        {/* Image URL */}
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-1">Buyer Image URL</label>
                                            <input defaultValue={user?.photoURL}
                                                name='photo'
                                                type="url"
                                                placeholder="https://...your_img_url"
                                                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                                            />
                                        </div>

                                        {/* Offered Price */}
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-1">Place your Price</label>
                                            <input
                                                name='bid'
                                                type="text"
                                                placeholder="e.g. Artisan Roasters"
                                                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                                            />
                                        </div>

                                        {/* Contact Info */}
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-1">Contact Info</label>
                                            <input
                                                type="text"
                                                placeholder="e.g. +1-555-1234"
                                                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                                            />
                                        </div>

                                        {/* Buttons */}
                                        <div className="flex justify-end gap-3 pt-2">
                                            <button
                                                onSubmit={handleBidSubmit}
                                                className="px-6 py-2 gradient-animate-btn">
                                                Submit Bid
                                            </button>
                                        </div>
                                    </form>
                                </div>
                                <div className="modal-action">
                                    <form>
                                        {/* if there is a button in form, it will close the modal */}
                                        <button className='btn gradient-animate-btn'>Close</button>
                                    </form>
                                </div>
                            </div>
                        </dialog>
                    </div>
                </div>

                {/* Product Description */}
                <div className="mt-8 border rounded-lg p-4">
                    <h3 className="font-semibold mb-2">Product Description</h3>
                    <div className="text-sm text-gray-700">
                        <p>
                            <strong>Condition:</strong> {condition}
                        </p>
                        <p>
                            <strong>Usage Time:</strong> {usage}
                        </p>
                        <p className="mt-3 text-gray-600 leading-relaxed">
                            {description}
                        </p>
                        <p className="mt-2 text-gray-600 leading-relaxed">
                            Many desktop publishing packages and web page editors now use Lorem
                            Ipsum as their default model text, and a search for 'lorem ipsum'
                            will uncover many web sites still in their infancy. Various versions
                            have evolved over the years, sometimes by accident, sometimes on
                            purpose (injected humour and the like).
                        </p>
                    </div>
                </div>
            </div>
            {/* products bids show */}
            <div>
                <h1 className='text-4xl font-bold'> Bids For This Products: <span className='gradient-text'>{bids.length}</span></h1>
                <div>
                    {
                        bids.map((bid, index) => <BidsTable key={bid._id} bid={bid} index={index}></BidsTable>)
                    }
                </div>
            </div>
        </MyContainer>
    );
};

export default ProductsDetails;