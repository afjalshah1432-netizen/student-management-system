import React, { useState } from 'react'

function Topbar() {
    const [image,setImage]=useState()
  return (
    <div>
      <div className="topdiv">
        <div className="admin-name">{name}</div>
        <div className="profilePic">{image}</div>
        <div className="notification">icon</div>
      </div>
    </div>
  )
}

export default Topbar
