import { useState } from "react"
import LoginForm from "../../../features/auth-by-login"
import RegisterFrom from "../../../features/auth-by-registration"

const LoginPage = () => {
    const [isLogin, setIsLogin] = useState(true)

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-slate-900 px-4">
            <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8">
                <h1 className="text-2xl font-semibold text-center text-gray-900 dark:text-white mb-6">
                    {isLogin ? "Welcome back" : "Create account"}
                </h1>

                {isLogin ? <LoginForm /> : <RegisterFrom />}

                <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}
                    <span
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-blue-500 hover:text-blue-600 cursor-pointer font-medium ml-1"
                    >
                        {isLogin ? 'Sign up' : 'Sign in'}
                    </span>
                </p>
            </div>
        </div>
    )
}

export default LoginPage