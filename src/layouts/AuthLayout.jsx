import React from 'react';
import logo from '../assets/ohc-logo.svg';
import illustration from '../assets/frame2.svg'; 

export const AuthLayout = ({ children }) => {
  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden font-sans text-slate-800 md:flex-row">
      <aside className="hidden h-full w-full flex-col bg-[#E6EEF6] p-8 md:flex md:w-1/2">
        <div className="w-full">
          <img src={logo} alt="OHC Logo" className="h-10 w-auto object-contain" />
        </div>
        <div className="flex flex-1 items-center justify-center p-8">
          <img src={illustration} alt="Medical Platform" className="h-full w-full max-h-[80%] max-w-[500px] object-contain drop-shadow-sm" />
        </div>
      </aside>
      <section className="flex h-full w-full items-center justify-center overflow-y-auto bg-[#F8FAFC] p-6 md:w-1/2 sm:p-12">
        <div className="w-full max-w-[420px]">
          {children}
        </div>
      </section>
    </div>
  );
};