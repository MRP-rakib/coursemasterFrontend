import React from 'react'
interface ContainerPropsType{
    children:React.ReactNode,
    className?:string
}
function Container({children,className}:ContainerPropsType) {
  return (
    <div className={`${className} max-w-7xl mx-auto px-4`}>
        {children}
    </div>
  )
}

export default Container