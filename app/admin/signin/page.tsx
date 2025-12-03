import Link from 'next/link'


export default function SignupForm() {
  return (
    <div className="flex flex-col justify-center sm:h-screen p-4">
      <div className="max-w-md w-full mx-auto border border-gray-300 rounded-2xl p-8">

        <div className="text-center mb-12">
          <h4 className='text-2xl font-bold'>Sign In</h4>
        </div>

        <form>
          <div className="space-y-6">

            <div>
              <label htmlFor="email" className="text-slate-900 text-sm font-medium mb-2 block">
                Email Id
              </label>
              <input
                id="email"
                name="email"
                type="text"
                placeholder="Enter email"
                className="text-slate-900 bg-white border border-gray-300 w-full text-sm px-4 py-3 rounded-md outline-blue-500"
              />
            </div>

            <div>
              <label htmlFor="password" className="text-slate-900 text-sm font-medium mb-2 block">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter password"
                className="text-slate-900 bg-white border border-gray-300 w-full text-sm px-4 py-3 rounded-md outline-blue-500"
              />
            </div>

            

            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 shrink-0 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="text-slate-600 ml-3 block text-sm">
                I accept the{' '}
                <a href="#" className="text-blue-600 font-medium hover:underline ml-1">
                  Terms and Conditions
                </a>
              </label>
            </div>
          </div>
          <div className="mt-12">
            <Link href='/admin/signup'
              
              className="w-full inline-block text-center py-3 px-4 text-sm tracking-wider font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none cursor-pointer"
            >
              Create an account
            </Link>
          </div>

          <p className="text-slate-600 text-sm mt-6 text-center">
            don&apos;t have an account?{' '}
            <Link href="/admin/signup" className="text-blue-600 font-medium hover:underline ml-1">
              Signup
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}
