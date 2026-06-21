import React from 'react';
import Button from '@/components/ui/Button';
import Image from 'next/image';

const FoodCard = (props) => {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-md w-1/5">
      {/* Image Section */}
      <div className="relative h-48">
        <button className="absolute top-3 right-3 z-10 bg-gray-500 rounded-full px-5 py-3 text-white">
          {props.vendor}
        </button>

        <Image
          src="/download.webp"
          alt="Food Image"
          fill
          className="object-cover"
        />
      </div>

      {/* Content Section */}
      <div className="p-4">
        <div className="flex items-center mb-2">
        <p className="text-lg font-semibold text-black flex-1">{props.name}</p>
        <p className="font-semibold text-gray-800">
          ${props.price.toFixed(2)}
        </p>
        </div>
        <p className="mt-1 text-gray-600">
          {props.description}
        </p>


        <div className="mt-4">
          <Button value="Add to Cart" />
        </div>
      </div>
    </div>
  );
};

export default FoodCard;