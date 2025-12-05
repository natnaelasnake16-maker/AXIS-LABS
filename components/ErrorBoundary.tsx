import React, { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
    // Here we could log to a service like Sentry or local storage
    const logs = JSON.parse(localStorage.getItem('error_logs') || '[]');
    logs.push({ message: error.message, stack: errorInfo.componentStack, time: new Date().toISOString() });
    localStorage.setItem('error_logs', JSON.stringify(logs.slice(-10))); // Keep last 10
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FDFDFD] flex items-center justify-center p-6">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 text-red-500">
              <AlertTriangle size={40} />
            </div>
            <h1 className="text-2xl font-bold text-[#0A1B3F] mb-4">System Anomaly Detected</h1>
            <p className="text-slate-500 mb-8">
              Our neural interface encountered an unexpected error. The technical team has been notified.
            </p>
            <div className="bg-slate-100 p-4 rounded-xl text-left text-xs font-mono text-slate-600 mb-8 overflow-auto max-h-32">
               {this.state.error?.toString()}
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-[#0A1B3F] text-white rounded-xl font-bold flex items-center justify-center gap-2 mx-auto hover:bg-[#00E0FF] hover:text-[#0A1B3F] transition-colors"
            >
              <RefreshCw size={18} /> Reboot System
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;