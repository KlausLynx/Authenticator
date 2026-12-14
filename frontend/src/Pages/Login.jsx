import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router';

export const LoginForm = () => {
    const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();
    const navigate = useNavigate()
    const token = 'your_token_here';

    const onSubmit = (data) => {
        console.log(data);

        setTimeout(() => {
            localStorage.setItem('userToken', JSON.stringify(token));
            alert('Login successful!');
        }, 1000)

        reset();
    };

    const inputStyle = `w-full rounded-md border border-gray-300 bg-white text-sm text-gray-900
        h-[2px] hover:h-9 focus:h-9
        [&:not(:placeholder-shown)]:h-9
        focus:px-2 [&:not(:placeholder-shown)]:px-2
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-orange-500`;

    return (
        <div className="flex min-h-screen items-center justify-center p-4 bg-[#1C1C1F]">
            <div className="relative flex w-full max-w-[500px] flex-col overflow-hidden rounded-lg bg-[#1c1c1f] text-white shadow-[0_0_20px_#c2410c] md:flex-row md:items-center">

                <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-br from-[#c2552d] to-[#3a1f17]
                    [clip-path:polygon(0_0,100%_0,100%_65%,0_100%)]
                    md:inset-0 md:h-auto
                    md:[clip-path:polygon(0_0,64%_0,17%_100%,0_100%)]"></div>

                <div className="relative z-10 order-1 p-6 text-center md:order-2 md:w-1/2 md:text-right">
                    <h2 className="text-xl font-bold sm:text-2xl">Welcome Back!</h2>
                    <p className="mt-2 text-sm text-gray-200 md:text-gray-300">
                        We are happy to have you with us again, if you need anything, we are here to help
                    </p>
                </div>

                {/* Form */}
                <form
                    className="relative z-10 order-2 w-full p-6 md:order-1 md:w-1/2"
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <h1 className="mb-6 text-center text-2xl font-black">Login</h1>

                    <div className="mb-5 w-full">
                        <div className="mb-1 flex items-center justify-between">
                            <label htmlFor="email" className="text-sm">Email</label>
                            <i className="fa-solid fa-envelope text-orange-500"></i>
                        </div>
                        <input
                            placeholder=" "
                            className={inputStyle}
                            type="email"
                            id="email"
                            {...register('email', {
                                required: 'Email is required',
                                pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: 'Invalid email address',
                                }
                            })}
                        />
                        {errors.email && <span className="mt-1 block text-xs text-red-400">{errors.email.message}</span>}
                    </div>

                    <div className="mb-6 w-full">
                        <div className="mb-1 flex items-center justify-between">
                            <label htmlFor="password" className="text-sm">Password</label>
                            <i className="fa-solid fa-lock text-orange-500"></i>
                        </div>
                        <input
                            placeholder=" "
                            className={inputStyle}
                            type="password"
                            id="password"
                            {...register('password', {
                                required: 'Password is required',
                                minLength: {
                                    value: 6,
                                    message: 'Password must be at least 6 characters long',
                                }
                            })}
                        />
                        {errors.password && <span className="mt-1 block text-xs text-red-400">{errors.password.message}</span>}
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full rounded-md bg-[#c2552d] py-2 font-semibold transition
                            hover:bg-[#c2410c] focus:outline-none focus:ring-2 focus:ring-orange-500
                            disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isSubmitting ? 'Signing in...' : 'Sign In'}
                    </button>
                    <div className="mt-4 flex items-center justify-between">
                        <p className="text-center text-sm text-gray-500">
                            Don't have an account?
                            <button
                                type="button"
                                className="font-semibold text-orange-500 hover:text-orange-600 focus:outline-none"
                                onClick={() => {
                                    navigate("/signup")
                                }}
                            >
                                    &nbsp;&nbsp;Sign up
                            </button>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    )
}