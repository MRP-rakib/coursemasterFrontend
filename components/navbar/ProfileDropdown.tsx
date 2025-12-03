import Image from 'next/image';
import Link from 'next/link';
interface ProfileDropdowntype {
    isOpenProfile?:boolean
}
const ProfileDropdown = ({isOpenProfile }: ProfileDropdowntype) => {
    return (
        <div className={`${isOpenProfile&&'opacity-100 visible'} absolute lg:group-hover:top-15 opacity-0 invisible 
         group-hover:visible group-hover:opacity-100 transition-all duration-300 
         right-0 top-15 lg:top-25 w-64 bg-white shadow-xl rounded-2xl overflow-hidden border
          border-gray-200`}>
            <div className="flex items-center gap-4 p-4 border-b border-gray-100">
                <div className="relative w-14 h-14 rounded-full overflow-hidden">
                    <Image
                        src="/avatar.avif"
                        alt="User Avatar"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="flex flex-col">
                    <h2 className="text-lg font-semibold text-gray-800">Rakib</h2>
                    <p className="text-sm text-gray-500">rakib@gmail.com</p>
                </div>
            </div>

            <div className="flex flex-col p-4 gap-2">
                <Link
                    href="/dashboard"
                    className="px-4 py-2 rounded-lg text-gray-700 hover:bg-blue-500 hover:text-white transition-colors"
                >
                    Dashboard
                </Link>
                <Link
                    href="/profile"
                    className="px-4 py-2 rounded-lg text-gray-700 hover:bg-green-500 hover:text-white transition-colors"
                >
                    Profile
                </Link>
                <Link
                    href="/settings"
                    className="px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-500 hover:text-white transition-colors"
                >
                    Settings
                </Link>
            </div>
        </div>
    );
};

export default ProfileDropdown;
