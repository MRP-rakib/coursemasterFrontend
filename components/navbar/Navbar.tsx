'use client'
import Link from 'next/link'
import Container from '../utils/Container'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import ProfileDropdown from './ProfileDropdown'
interface MobileMenuPropsType {
    token: string | null,
    onClick: () => void,
}

function Navbar() {
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [isOpenProfile, setIsOpenProfile] = useState<boolean>(false)
    const [token,setToken] =useState<string>('')
    useEffect(()=>{
        const token = localStorage.getItem('token')
        const timer=setTimeout(() => {
            if(token){
            setToken(token)
        }
        }, 0);
        return ()=>clearTimeout(timer)
    },[])
    const handelOpen = () => {
        setIsOpen(true)
    }
    const handelClose = () => {
        setIsOpen(false)
    }
    const handelProfile = () => {
        setIsOpenProfile(prev => !prev)
    }

    return (
        <nav className='py-4 border-b border-gray-200'>
            <Container>
                <div className='flex items-center justify-between'>
                    <Link href='/' className='text-2xl font-bold'>Course <span className='text-blue-600'>Master</span></Link>
                    <div className='flex items-center gap-2 lg:hidden'>
                        {token ?
                            (<div onClick={handelProfile} className=' relative group'>
                                <div className="relative w-10 h-10 rounded-full overflow-hidden">
                                    <Image
                                        src="/avatar.avif"
                                        alt="User Avatar"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <ProfileDropdown isOpenProfile={isOpenProfile} />
                            </div>) : (<div className=' hidden lg:flex items-center gap-2'>
                                <Link href='/signin' className='py-2 px-4 bg-blue-500 text-white
                         hover:bg-white hover:text-black border
                          border-blue-500 rounded'>
                                    signin
                                </Link>
                                <Link href='/signup' className='py-2 px-4 bg-white text-black
                         hover:bg-blue-500 hover:text-white border
                          border-blue-500 rounded'>
                                    Register
                                </Link>
                            </div>)}
                        <button onClick={handelOpen} className='w-8 h-8 lg:hidden flex items-center justify-center text-blue-500 border border-gray-300 rounded'>
                            <Menu />
                        </button>
                    </div>
                    <ul className='hidden lg:flex items-center gap-12 text-base font-medium capitalize'>
                        <Link href='/courses'>courses</Link>
                        <Link href='/admin'>admin</Link>
                    </ul>
                    <div className='hidden lg:block'>
                        {token ? (<div className=' relative group'>
                            <div className="relative w-12 h-12 rounded-full overflow-hidden">
                                <Image
                                    src="/avatar.avif"
                                    alt="User Avatar"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <ProfileDropdown />
                        </div>) : (<div className=' hidden lg:flex items-center gap-2'>
                            <Link href='/signin' className='py-2 px-4 bg-blue-500 text-white
                         hover:bg-white hover:text-black border
                          border-blue-500 rounded'>
                                signin
                            </Link>
                            <Link href='/signup' className='py-2 px-4 bg-white text-black
                         hover:bg-blue-500 hover:text-white border
                          border-blue-500 rounded'>
                                Register
                            </Link>
                        </div>)}


                    </div>
                </div>
            </Container>

            {
                isOpen && <MobileMenu onClick={handelClose} token={token} />

            }
        </nav>
    )
}

const MobileMenu = ({ onClick, token }: MobileMenuPropsType) => {
    return (
        <div className={`lg:hidden absolute top-0 border-r h-screen w-full border-gray-200 bg-[rgba(0,0,0,0.3)]`}>
            <div className={` relative flex flex-col gap-5 p-5 border-r border-gray-200 bg-white h-screen w-[250px] md:w-[350px]`}>
                <Link href='/' className='text-2xl font-bold'>Course <span className='text-blue-600'>Master</span></Link>
                <button onClick={onClick} className=' absolute top-5 right-2 bg-white w-8 h-8 border-gray-300 text-red-500 flex
                 items-center justify-center border rounded-full'>
                    <X />
                </button>
                <ul className='lg:hidden flex justify-center flex-col gap-4 text-base font-medium capitalize'>
                    <Link href='/courses'>courses</Link>
                    <Link href='/admin'>admin</Link>
                </ul>
                <div className='lg:hidden block'>
                    {token ? (<div>
                        <Link href='/signin' className='py-2 px-4 bg-red-500 text-white
                         hover:bg-white hover:text-black border
                          border-blue-500 rounded'>
                            logout
                        </Link>
                    </div>) : (<div className='flex items-center gap-2'>
                        <Link href='/signin' className='py-2 px-4 bg-blue-500 text-white
                         hover:bg-white hover:text-black border
                          border-blue-500 rounded'>
                            signin
                        </Link>
                        <Link href='/signup' className='py-2 px-4 bg-white text-black
                         hover:bg-blue-500 hover:text-white border
                          border-blue-500 rounded'>
                            Register
                        </Link>
                    </div>)}
                </div>

            </div>
        </div>
    )
}

export default Navbar