import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
    children: ReactNode;
    fallback?: ReactNode;
}

interface State {
    hasError: boolean;
    error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Error caught by boundary:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback;
            }

            return (
                <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
                    <span className="text-6xl mb-4">😔</span>
                    <h2 className="text-2xl font-bold text-earth-800 mb-2">Something went wrong</h2>
                    <p className="text-earth-600 mb-6">We're sorry, an unexpected error occurred.</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="px-6 py-3 bg-honey-500 text-white rounded-lg hover:bg-honey-600"
                    >
                        Reload Page
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
