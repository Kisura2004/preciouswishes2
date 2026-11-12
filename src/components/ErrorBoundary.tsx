import React, { Component, ErrorInfo, ReactNode } from 'react';
import { CatHeartLogo } from './CatHeartLogo';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  props: Props;
  state: State;

  constructor(props: Props) {
    super(props);
    this.props = props;
    this.state = {
      hasError: false
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[ErrorBoundary caught error]:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-[#fffdfa] flex flex-col items-center justify-center p-6 text-center select-none">
          <div className="max-w-md mx-auto flex flex-col items-center gap-5 p-8 bg-white border border-stone-200 rounded-3xl shadow-xl">
            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-amber-600">
              <CatHeartLogo size={44} />
            </div>
            <div className="space-y-2">
              <h2 className="text-xl font-serif font-bold text-stone-900">
                Something went wrong
              </h2>
              <p className="text-xs text-stone-500 leading-relaxed">
                We encountered an unexpected issue while loading this page. Please refresh or return to the homepage.
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold shadow-xs transition cursor-pointer"
              >
                Reload Page
              </button>
              <a
                href="/"
                className="px-5 py-2.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold transition cursor-pointer"
              >
                Go Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
