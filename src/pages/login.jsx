import { useState } from "react";

export default function Login() {
    const [password, setPassword] = useState(true);
    const openEye = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZlcnNpb249IjEuMSIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiB4PSIwIiB5PSIwIiB2aWV3Qm94PSIwIDAgNTExLjk5OSA1MTEuOTk5IiBzdHlsZT0iZW5hYmxlLWJhY2tncm91bmQ6bmV3IDAgMCA1MTIgNTEyIiB4bWw6c3BhY2U9InByZXNlcnZlIj48Zz48cGF0aCBkPSJNNTA4Ljc0NSAyNDYuMDQxYy00LjU3NC02LjI1Ny0xMTMuNTU3LTE1My4yMDYtMjUyLjc0OC0xNTMuMjA2UzcuODE4IDIzOS43ODQgMy4yNDkgMjQ2LjAzNWExNi44OTYgMTYuODk2IDAgMCAwIDAgMTkuOTIzYzQuNTY5IDYuMjU3IDExMy41NTcgMTUzLjIwNiAyNTIuNzQ4IDE1My4yMDZzMjQ4LjE3NC0xNDYuOTUgMjUyLjc0OC0xNTMuMjAxYTE2Ljg3NSAxNi44NzUgMCAwIDAgMC0xOS45MjJ6TTI1NS45OTcgMzg1LjQwNmMtMTAyLjUyOSAwLTE5MS4zMy05Ny41MzMtMjE3LjYxNy0xMjkuNDE4IDI2LjI1My0zMS45MTMgMTE0Ljg2OC0xMjkuMzk1IDIxNy42MTctMTI5LjM5NSAxMDIuNTI0IDAgMTkxLjMxOSA5Ny41MTYgMjE3LjYxNyAxMjkuNDE4LTI2LjI1MyAzMS45MTItMTE0Ljg2OCAxMjkuMzk1LTIxNy42MTcgMTI5LjM5NXoiIGZpbGw9IiNmZmZmZmYiIG9wYWNpdHk9IjEiIGRhdGEtb3JpZ2luYWw9IiMwMDAwMDAiPjwvcGF0aD48cGF0aCBkPSJNMjU1Ljk5NyAxNTQuNzI1Yy01NS44NDIgMC0xMDEuMjc1IDQ1LjQzMy0xMDEuMjc1IDEwMS4yNzVzNDUuNDMzIDEwMS4yNzUgMTAxLjI3NSAxMDEuMjc1UzM1Ny4yNzIgMzExLjg0MiAzNTcuMjcyIDI1NnMtNDUuNDMzLTEwMS4yNzUtMTAxLjI3NS0xMDEuMjc1em0wIDE2OC43OTFjLTM3LjIzIDAtNjcuNTE2LTMwLjI4Ny02Ny41MTYtNjcuNTE2czMwLjI4Ny02Ny41MTYgNjcuNTE2LTY3LjUxNiA2Ny41MTYgMzAuMjg3IDY3LjUxNiA2Ny41MTYtMzAuMjg2IDY3LjUxNi02Ny41MTYgNjcuNTE2eiIgZmlsbD0iI2ZmZmZmZiIgb3BhY2l0eT0iMSIgZGF0YS1vcmlnaW5hbD0iIzAwMDAwMCI+PC9wYXRoPjwvZz48L3N2Zz4=';
    const closeEye = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZlcnNpb249IjEuMSIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiB4PSIwIiB5PSIwIiB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgc3R5bGU9ImVuYWJsZS1iYWNrZ3JvdW5kOm5ldyAwIDAgNTEyIDUxMiIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgY2xhc3M9IiI+PGc+PHBhdGggZD0ibTc5Ljg5MSA2NS4wNzggNy4yNy03LjI3Qzg3LjY5IDU5Ljc4NyA4OCA2MS44NTYgODggNjRjMCAxMy4yMzQtMTAuNzY2IDI0LTI0IDI0LTIuMTQ0IDAtNC4yMTMtLjMxLTYuMTkyLS44MzlsNy4yNy03LjI3YTE1LjkyOSAxNS45MjkgMCAwIDAgMTQuODEzLTE0LjgxM3ptNDcuNjA1LTMuMDIxYy0uNDkyLS44ODUtNy40Ny0xMy4xMTItMjEuMTEtMjMuNDc0bC01LjgyMSA1LjgyMWM5Ljk0NiA3LjMxMyAxNi4yNDggMTUuODQyIDE4LjcyOSAxOS42MDJDMTE0LjU1MyA3MS4yMjUgOTUuOTU1IDk2IDY0IDk2Yy00Ljc5MiAwLTkuMjQ4LS42MTMtMTMuNDQxLTEuNTkxbC02LjU3MyA2LjU3M0M1MC4wMjkgMTAyLjgzNSA1Ni42NzEgMTA0IDY0IDEwNGM0MS44NzMgMCA2Mi42MzMtMzYuNTA0IDYzLjQ5Ni0zOC4wNTdhMy45OTcgMy45OTcgMCAwIDAgMC0zLjg4NnptLTE2LjY2OC0zOS4yMjktODggODhDMjIuMDQ3IDExMS42MDkgMjEuMDIzIDExMiAyMCAxMTJzLTIuMDQ3LS4zOTEtMi44MjgtMS4xNzJhMy45OTcgMy45OTcgMCAwIDEgMC01LjY1NmwxMS4xOTYtMTEuMTk2QzEwLjI2OCA4My4wNDkgMS4wNzEgNjYuOTY0LjUwNCA2NS45NDNhNCA0IDAgMCAxIDAtMy44ODdDMS4zNjcgNjAuNTA0IDIyLjEyNyAyNCA2NCAyNGMxMC44MjcgMCAyMC4yMDUgMi40NyAyOC4yMjIgNi4xMjJsMTIuOTUtMTIuOTVjMS41NjMtMS41NjMgNC4wOTQtMS41NjMgNS42NTYgMHMxLjU2MyA0LjA5NCAwIDUuNjU2ek0zNC4zMzMgODguMDExIDQ0LjQ2IDc3Ljg4NEM0MS42NjMgNzMuOTYgNDAgNjkuMTc1IDQwIDY0YzAtMTMuMjM0IDEwLjc2Ni0yNCAyNC0yNCA1LjE3NSAwIDkuOTYgMS42NjMgMTMuODg0IDQuNDU5bDguMTg5LTguMTg5Qzc5LjYwMyAzMy42NzkgNzIuMjUxIDMyIDY0IDMyIDMyLjA0NSAzMiAxMy40NDcgNTYuNzc1IDguNzA3IDYzLjk5NGMzLjAxIDQuNTYyIDExLjY2MiAxNi4xMSAyNS42MjYgMjQuMDE3em0xNS45MzQtMTUuOTM1IDIxLjgwOS0yMS44MDlDNjkuNjk3IDQ4Ljg2MiA2Ni45NTggNDggNjQgNDhjLTguODIyIDAtMTYgNy4xNzgtMTYgMTYgMCAyLjk1OC44NjIgNS42OTcgMi4yNjcgOC4wNzZ6IiBmaWxsPSIjZmZmZmZmIiBvcGFjaXR5PSIxIiBkYXRhLW9yaWdpbmFsPSIjMDAwMDAwIiBjbGFzcz0iIj48L3BhdGg+PC9nPjwvc3ZnPg==';

    const handleShowPassword = () => {
        setPassword(prevState=> !prevState)
    }
    return (
        <>
            <div className="relative flex min-h-screen flex-1 bg-[#000f2c] overflow-hidden">
                <div className="relative z-20 flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24 w-3/5 mx-auto">
                    <div className="mx-auto w-full sm:w-[80%] md:w-[80%] lg:w-[100%] xl:w-[60%] px-6 py-16 sm:p-16 bg-gradient-to-b from-[rgba(255,255,255,0.1)] to-[rgba(255,255,255,0.05)] border border-t-0 border-l-0 border-b-[rgba(0,170,108,0.5)] border-r-[rgba(0,170,108,0.5)] rounded-[46px]">
                        <div>
                            <img
                                alt="Your Company"
                                src="/logo.svg"
                                className="h-16 w-auto"
                            />
                            <h2 className="mt-8 text-2xl/9 font-medium tracking-tight text-white font-oxanium">Sign in to your account</h2>

                        </div>

                        <div className="mt-10">
                            <div>
                                <form action="#" method="POST" className="space-y-6">
                                    <div>
                                        <label htmlFor="email" className="block text-sm/6 font-oxanium font-medium text-white">
                                            Email address
                                        </label>
                                        <div className="mt-2">
                                            <input
                                                id="email"
                                                name="email"
                                                type="email"
                                                required
                                                autoComplete="email"
                                                placeholder="Email Address"
                                                className="w-full bg-[#1E3954] rounded-[20px] px-6 py-4 font-lato text-base text-white focus:outline-none"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="password" className="block text-sm/6 font-oxanium font-medium text-white">
                                            Password
                                        </label>
                                        <div className="mt-2">
                                            <div className="relative">
                                                <input
                                                    id="password"
                                                    name="password"
                                                    type={password ? 'password': 'text'}
                                                    required
                                                    autoComplete="current-password"
                                                    placeholder="Password"
                                                    className="w-full bg-[#1E3954] rounded-[20px] px-6 py-4 font-lato text-base text-white focus:outline-none"
                                                />
                                                <button type="button" onClick={handleShowPassword}>
                                                    <img className="h-6 w-6 absolute right-6 top-1/2 -translate-y-1/2" src={password ? closeEye : openEye} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex gap-3">
                                            <div className="flex h-6 shrink-0 items-center">
                                                <div className="group grid size-4 grid-cols-1">
                                                    <input
                                                        id="remember-me"
                                                        name="remember-me"
                                                        type="checkbox"
                                                        className="col-start-1 row-start-1 appearance-none rounded border border-gray-300 bg-white checked:border-[#04D1D6] checked:bg-[#04D1D6] indeterminate:border-[#04D1D6] indeterminate:bg-[#04D1D6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04D1D6] disabled:border-gray-300 disabled:bg-gray-100 disabled:checked:bg-gray-100 forced-colors:appearance-auto"
                                                    />
                                                    <svg
                                                        fill="none"
                                                        viewBox="0 0 14 14"
                                                        className="pointer-events-none col-start-1 row-start-1 size-3.5 self-center justify-self-center stroke-white group-has-[:disabled]:stroke-gray-950/25"
                                                    >
                                                        <path
                                                            d="M3 8L6 11L11 3.5"
                                                            strokeWidth={2}
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            className="opacity-0 group-has-[:checked]:opacity-100"
                                                        />
                                                        <path
                                                            d="M3 7H11"
                                                            strokeWidth={2}
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            className="opacity-0 group-has-[:indeterminate]:opacity-100"
                                                        />
                                                    </svg>
                                                </div>
                                            </div>
                                            <label htmlFor="remember-me" className="block text-sm/6 text-white font-lato">
                                                Remember me
                                            </label>
                                        </div>

                                        <div className="text-sm/6">
                                            <a href="#" className="font-medium text-[#04D1D6] hover:text-[#04F1D4] font-lato">
                                                Forgot password?
                                            </a>
                                        </div>
                                    </div>

                                    <div>
                                        <button
                                            type="submit"
                                            className="flex w-full justify-center bg-[#04D1D6] rounded-[20px] px-6 py-3 font-lato text-xl font-medium text-black focus:outline-none"
                                        >
                                            Sign in
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <div className="mt-6">
                                <div className="relative">
                                    <div className="relative flex justify-center text-sm/6 font-medium">
                                        <span className="px-6 text-white">Or</span>
                                    </div>
                                </div>

                                <div className="mt-6 grid grid-cols-2 gap-4">
                                    <a
                                        href="#"
                                        className="flex w-full items-center justify-center gap-3 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus-visible:ring-transparent"
                                    >
                                        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
                                            <path
                                                d="M12.0003 4.75C13.7703 4.75 15.3553 5.36002 16.6053 6.54998L20.0303 3.125C17.9502 1.19 15.2353 0 12.0003 0C7.31028 0 3.25527 2.69 1.28027 6.60998L5.27028 9.70498C6.21525 6.86002 8.87028 4.75 12.0003 4.75Z"
                                                fill="#EA4335"
                                            />
                                            <path
                                                d="M23.49 12.275C23.49 11.49 23.415 10.73 23.3 10H12V14.51H18.47C18.18 15.99 17.34 17.25 16.08 18.1L19.945 21.1C22.2 19.01 23.49 15.92 23.49 12.275Z"
                                                fill="#4285F4"
                                            />
                                            <path
                                                d="M5.26498 14.2949C5.02498 13.5699 4.88501 12.7999 4.88501 11.9999C4.88501 11.1999 5.01998 10.4299 5.26498 9.7049L1.275 6.60986C0.46 8.22986 0 10.0599 0 11.9999C0 13.9399 0.46 15.7699 1.28 17.3899L5.26498 14.2949Z"
                                                fill="#FBBC05"
                                            />
                                            <path
                                                d="M12.0004 24.0001C15.2404 24.0001 17.9654 22.935 19.9454 21.095L16.0804 18.095C15.0054 18.82 13.6204 19.245 12.0004 19.245C8.8704 19.245 6.21537 17.135 5.2654 14.29L1.27539 17.385C3.25539 21.31 7.3104 24.0001 12.0004 24.0001Z"
                                                fill="#34A853"
                                            />
                                        </svg>
                                        <span className="text-sm/6 font-semibold">Google</span>
                                    </a>

                                    <a
                                        href="#"
                                        className="flex w-full items-center justify-center gap-3 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus-visible:ring-transparent"
                                    >
                                        <svg fill="currentColor" viewBox="0 0 320 512" aria-hidden="true" className="size-5 fill-[#1877F2]">
                                            <path
                                                d="M279.14 288l14.22-92.66h-88.91V127.35c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S293.6 0 262.18 0c-73.22 0-121.06 44.38-121.06 124.72v70.62H89.09V288h52.03v224h100.2V288z"
                                                fillRule="evenodd"
                                                clipRule="evenodd"
                                            />
                                        </svg>

                                        <span className="text-sm/6 font-semibold">Facebook</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <img src="/circle2.png" alt="" className="absolute h-screen left-[40%] -translate-x-1/2 top-[40%] overflow-hidden" />
                <img src="/bg_pattern.png" alt="" className="absolute right-0 -top-10 h-screen" />
            </div>
        </>
    )
}
