
import React from 'react';
import { ViewState } from '../types';
import { ArrowLeft } from 'lucide-react';

interface LegalProps {
  type: 'TERMS' | 'PRIVACY';
  setView: (view: ViewState) => void;
}

const Legal: React.FC<LegalProps> = ({ type, setView }) => {
  return (
    <div className="min-h-screen bg-[#FDFDFD] pt-24 pb-20">
      <div className="container mx-auto px-6 max-w-4xl">
        <button onClick={() => setView(ViewState.HOME)} className="flex items-center gap-2 text-slate-500 hover:text-[#0A1B3F] mb-8 font-bold text-sm">
          <ArrowLeft size={16} /> Back
        </button>
        
        <div className="glass-premium p-8 md:p-12 rounded-[2rem] border border-slate-200">
          <h1 className="text-3xl md:text-4xl font-bold text-[#0A1B3F] mb-8">
            {type === 'TERMS' ? 'Terms of Service' : 'Privacy Policy'}
          </h1>
          
          <div className="prose prose-slate max-w-none">
            {type === 'TERMS' ? (
              <>
                <h3>1. Acceptance of Terms</h3>
                <p>By accessing and using Axis Labs, you agree to comply with and be bound by these Terms of Service.</p>
                <h3>2. Access & Use</h3>
                <p>You agree to use our platform only for lawful purposes. Unauthorized use of our AI agents or ERP systems is strictly prohibited.</p>
                <h3>3. Intellectual Property</h3>
                <p>All content, branding, and code provided by Axis Labs remain the property of Axis Labs Inc. unless explicitly transferred via a Startup Kit contract.</p>
              </>
            ) : (
              <>
                <h3>1. Data Collection</h3>
                <p>We collect information you provide directly to us, such as your name, email address, and payment information when you register for an account.</p>
                <h3>2. Usage of AI Data</h3>
                <p>Interactions with our AI agents may be processed to improve model performance. Do not share sensitive personal identifiers in open chat sessions.</p>
                <h3>3. Cookies</h3>
                <p>We use local storage and cookies to maintain your session security and preferences.</p>
              </>
            )}
            
            <p className="mt-8 text-sm text-slate-400">Last updated: March 15, 2025</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Legal;
