import { useForm, useWatch } from 'react-hook-form';
import { useNavigate } from 'react-router';

export const SignUpForm = () => {
    const { register, handleSubmit, control, formState: { errors, isSubmitting }, reset } = useForm();
    const navigate = useNavigate()
    const password = useWatch({ control, name: 'password', defaultValue: '' });
    const onSubmit = (data) => {
        localStorage.setItem('formData', JSON.stringify(data))
        reset();
    };

    const inputStyle = `w-full rounded-md border border-gray-300 bg-white text-sm text-gray-900
        h-[3px] hover:h-9 focus:h-9
        [&:not(:placeholder-shown)]:h-9
        focus:px-2 [&:not(:placeholder-shown)]:px-2
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-orange-500`;

    return (
        <div className="flex min-h-screen items-center justify-center p-4 bg-[#1C1C1F]">
            <div className="relative flex flex-col bg-[#1c1c1f] text-white max-w-[500px] rounded-lg shadow-[0_0_20px_#c2410c] p-4 md:flex-row md:items-center overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-44 bg-gradient-to-br from-[#c2552d] to-[#3a1f17] 
                [clip-path:polygon(0_0,100%_0,0_100%,0_100%)]
                md:inset-0 md:h-auto
                md:[clip-path:polygon(0_0,64%_0,17%_100%,0_100%)]
                " />
                    <div className="relative z-10 order-1">
                        <div>
                            <h2 className="text-xl font-bold sm:text-2xl">Welcome!</h2>
                            <p>
                                We're delighted to have you here. if you need any assistance feel free to reach out .
                            </p>
                        </div>
                    </div>

                    {/* form */}
                    <form className="relative z-10 w-full p-4 order-2" onSubmit={handleSubmit(onSubmit)}>
                        <h1 className="mb-6 text-center text-2xl font-black">Sign Up</h1>
                        {/* username */}
                        <div className="mb-4">
                            <div className="flex justify-between items-center">
                                <label htmlFor="username" className="text-sm">UserName</label>
                                <i class="fa fa-user text-orange-500" aria-hidden="true"></i>
                            </div>
                            <input type="text"
                            placeholder='Enter your username'
                            className={inputStyle}
                            {...register('username', 
                                { required: 'Username is required' })
                            }
                            />
                        </div>
                        {errors.username && <p className="text-red-500 text-sm">{errors.username.message}</p>}
                        {/* email */}
                        <div className="mb-4">
                            <div className="flex justify-between items-center">
                                <label htmlFor="email" className="text-sm">Email</label>
                                <i class="fa fa-envelope text-orange-500" aria-hidden="true"></i>
                            </div>
                            <input type="email" 
                            placeholder='john@anymail.com'
                            className={inputStyle}
                            {...register('email', 
                                { required: 'Email is required', 
                                    pattern: { value: /^\S+@\S+$/i, 
                                        message: 'Invalid email address' 
                                    } 
                                })
                            }
                            />
                        </div>
                        {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                        {/* password */}
                        <div className="mb-4">
                            <div className="flex justify-between items-center">
                                <label htmlFor="password" className="text-sm">Password</label>
                                <i class="fa fa-lock text-orange-500" aria-hidden="true"></i>
                            </div>
                            <input type="password"
                            placeholder='Enter your password'
                            className={inputStyle}
                            {...register('password', 
                                { required: 'Password is required', 
                                    minLength: { value: 6, message: 'Password must be at least 6 characters' } 
                                })
                            }
                            />
                        </div>
                        {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
                        {/* confirm password */}
                        <div className="mb-4 ">
                            <div className="flex justify-between items-center">
                                <label htmlFor="confirmPassword" className="text-sm">Confirm Password</label>
                                <i class="fa fa-lock text-orange-500" aria-hidden="true"></i>
                            </div>
                            <input type="password" 
                            className={inputStyle}
                            placeholder='Confirm your password'
                            {...register('confirmPassword', 
                                { required: 'Please confirm your password', validate: (value) => value === password || 'Passwords do not match' })}
                            />
                        </div>
                        {errors.confirmPassword && <p className="text-red-500 text-sm">{errors.confirmPassword.message}</p>}
                        {/* age */}
                        <div className="mb-4">
                            <div className="flex justify-between items-center">
                                <label htmlFor="age" className="text-sm">Are you above 18?</label>
                                <input type="checkbox" id="age" {...register('age', {required: 'You must be above 18 years old'})} />
                            </div>
                        </div>
                        {errors.age && <p className='text-red-500 text-sm'>{errors.age.message}</p> }
                        <button type="submit" className='w-full rounded-md bg-[#c2552d] py-2 font-semibold transition
                            hover:bg-[#c2410c] focus:outline-none focus:ring-2 focus:ring-orange-500
                            disabled:cursor-not-allowed disabled:opacity-60' disabled={isSubmitting}>
                            Sign Up
                        </button>
                        <div className="mt-4 flex items-center justify-between">
                            <p className="text-center text-sm text-gray-500">
                                Already have an account?
                                <button
                                    type="button"
                                    className="font-semibold text-orange-500 hover:text-orange-600 focus:outline-none"
                                    onClick={() => {
                                        navigate('/login')
                                    }}
                                >
                                        &nbsp;&nbsp;Login in
                                </button>
                            </p>
                        </div>
                    </form>
            </div>
        </div>
    )
}