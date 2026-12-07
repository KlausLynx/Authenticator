import { useForm } from 'react-hook-form'

export const LoginForm =  () => {
    const { register, handleSubmit, formState: { errors, isSubmitting,}, reset} = useForm();
    const token = 'your_token_here'; 

    const onSubmit = (data) => {
        console.log(data);

        setTimeout(() => {
            localStorage.setItem('userToken', JSON.stringify(token));
            alert('Login successful!');
        }, 1000)

        reset();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div>
                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    id="email"
                    {...register('email', { 
                        required: 'Email is required', 
                        pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address',
                        }
                    })
                    }
                />
                {errors.email && <span>{errors.email.message}</span>}
            </div>

            <div>
                <label htmlFor="password">Password</label>
                <input
                    type="password"
                    id="password"
                    {...register('password', {
                        required: 'Password is required',
                        minLength: {
                            value: 6,
                            message: 'Password must be at least 6 characters long',
                        }
                    }
                    )}
                />
                {errors.password && <span>{errors.password.message}</span>}
            </div>

            <div>
                <button type="submit" disabled={isSubmitting}>Sign In</button>
            </div>
        </form>
    )
}