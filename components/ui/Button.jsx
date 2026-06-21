import React from 'react'

const Button = (props) => {
    
  return (
    <button className="bg-yellow-500 w-full hover:bg-yellow-700 text-black py-2 px-4 rounded-xl font-medium transition-all">
      {props.value}
    </button>
  )
}

export default Button