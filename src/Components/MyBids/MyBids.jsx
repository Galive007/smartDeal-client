import React, { use, useEffect, useState } from 'react';
import { AuthContext } from '../../Contexts/AuthContext';
import MyContainer from '../MyContainer/MyContainer';
import Swal from 'sweetalert2';
import useAxiosSecure from '../Hooks/useAxiosSecure';


const MyBids = () => {
    const { user } = use(AuthContext)
    const [bids, setBids] = useState([])
    // console.log(user.accessToken);
    const axiosSecure=useAxiosSecure()
    

    useEffect(()=>{
        axiosSecure.get(`/bids?email=${user.email}`)
        .then(data=>{
            setBids(data.data)
        })
    },[user,axiosSecure])
    // useEffect(()=>{
    //     if(user?.email){
    //         fetch(`http://localhost:3000/bids?email=${user.email}`,{
    //             headers:{
    //                 authorization:`bearer ${localStorage.getItem('token')}`
    //             }
    //         })
    //             .then(res => res.json())
    //             .then(data => {
    //                 // console.log('data paichi', data);
    //                 setBids(data)
    //             })
    //     }
    // },[user])
    
    // useEffect(() => {
    //     if (user?.email) {
    //         fetch(`http://localhost:3000/bids?email=${user.email}`,{
    //             headers:{
    //                 authorization:`bearer ${user.accessToken}`
    //             }
    //         })
    //             .then(res => res.json())
    //             .then(data => {
    //                 // console.log('data paichi', data);
    //                 setBids(data)
    //             })
    //     }
    // }, [user])

    // Example: handle remove action
    const handleRemove = (id) => {
        console.log(`Bid with ID ${id} removed`);
        // You can later replace this with a DELETE API call to your backend
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`http://localhost:3000/bids/${id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log('after delete', data);
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                            });
                            const remainingBids=bids.filter(bid=>bid._id!==id)
                            setBids(remainingBids)
                        }
                    })
            }
        });
    };
    return (
        <div>
            <MyContainer>
                <h1 className='text-center text-2xl font-bold'>My Bids: <span className='gradient-text'>{bids.length}</span></h1>
                <div className="overflow-x-auto rounded-md mt-6">
                    <table className="min-w-full text-sm text-left">
                        <thead className="bg-gray-100 text-gray-700">
                            <tr>
                                <th className="py-3 px-4 border-b">SL No</th>
                                <th className="py-3 px-4 border-b">Buyer</th>
                                <th className="py-3 px-4 border-b">Email</th>
                                <th className="py-3 px-4 border-b">Bid Price</th>
                                <th className="py-3 px-4 border-b">Status</th>
                                <th className="py-3 px-4 border-b">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bids.map((bid, index) => (
                                <tr key={bid._id} className=" hover:bg-gray-50">
                                    <td className="py-3 px-4">{index + 1}</td>
                                    <td className="py-3 px-4">{bid.buyer_name}</td>
                                    <td className="py-3 px-4 text-gray-600">{bid.buyer_email}</td>
                                    <td className="py-3 px-4 font-semibold">${bid.bid_price}</td>
                                    <td className="py-3 px-4">
                                        <span className={`px-3 py-1 rounded-full text-white text-xs font-medium 
                  ${bid.status === "pending" ? "bg-yellow-500" :
                                                bid.status === "accepted" ? "bg-green-500" : "bg-red-500"}`}>
                                            {bid.status}
                                        </span>
                                    </td>
                                    {/* Actions */}
                                    <td className="py-3 px-4">
                                        <button
                                            onClick={() => handleRemove(bid._id)}
                                            className="px-3 py-1 border border-red-500 text-red-500 rounded hover:bg-red-50"
                                        >
                                            Remove Bid
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </MyContainer>
        </div>
    );
};

export default MyBids;