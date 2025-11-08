import React from 'react';

const BidsTable = ({bid,index}) => {
    const {bid_price,buyer_name,buyer_email,buyer_photo
}=bid

// {productTitle,product,proPhoto}
    return (
        <div className="overflow-x-auto border-gray-400 rounded-md mt-4">
      <table className="min-w-full text-sm text-left">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="py-3 px-4 border-b">SL No</th>
            {/* <th className="py-3 px-4 border-b">Product</th> */}
            <th className="py-3 px-4 border-b">Seller</th>
            <th className="py-3 px-4 border-b">Bid Price</th>
            <th className="py-3 px-4 border-b">Actions</th>
          </tr>
        </thead>
        <tbody>
            <tr className="border-b hover:bg-gray-50">
              <td className="py-3 px-4">{index + 1}</td>
              {/* <td className="py-3 px-4 flex items-center ">
                <img src={proPhoto} alt="product" className="w-10 h-10 rounded-md" />
                <div>
                  <p className="font-medium">{productTitle?productTitle:product}</p>
                  <p className="text-gray-500 text-sm">{bid_price}</p>
                </div>
              </td> */}
              <td className="py-3 px-4 flex items-center gap-2.5">
                <img src={buyer_photo} alt="avatar" className="w-8 h-8 rounded-full" />
                <div>
                  <p className="font-medium">{buyer_name}</p>
                  <p className="text-gray-500 text-sm">{buyer_email}</p>
                </div>
              </td>
              <td className="py-3 px-4 font-semibold">{bid_price}</td>
              <td className="py-3 px-4 flex gap-2">
                <button className="px-3 py-1 border border-green-500 text-green-600 rounded hover:bg-green-50">
                  Accept Offer
                </button>
                <button className="px-3 py-1 border border-red-500 text-red-600 rounded hover:bg-red-50">
                  Reject Offer
                </button>
              </td>
            </tr>
          
        </tbody>
      </table>
    </div>
    );
};

export default BidsTable;