

const ErrorMessage = ({ message, onRetry }) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] py-12 px-4">
            <div className="card max-w-md w-full p-8 text-center">
                <div className="mb-6 flex justify-center">
                    <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center">
                        <svg
                            className="w-10 h-10 text-red-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                        </svg>
                    </div>
                </div>

                <h3 className="text-xl font-semibold text-white mb-3">
                    Oops! Something went wrong
                </h3>
                <p className="text-gray-300 mb-6">
                    {message || 'An unexpected error occurred. Please try again.'}
                </p>

                {onRetry && (
                    <button
                        onClick={onRetry}
                        className="btn-primary inline-flex items-center gap-2"
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                            />
                        </svg>
                        Try Again
                    </button>
                )}
            </div>
        </div>
    );
};

export default ErrorMessage;
