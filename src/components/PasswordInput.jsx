import React, { useState, forwardRef } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';

export const PasswordInput = forwardRef(({ label, error, id, ...props }, ref) => {
  const [show, setShow] = useState(false);
  return (
    <div className="mb-5 flex flex-col">
      <label htmlFor={id} className="mb-2 text-sm font-medium text-slate-700">{label}</label>
      <div className="relative flex items-center">
        <input
          id={id}
          ref={ref}
          type={show ? 'text' : 'password'}
          autoComplete="new-password"
          className={`w-full rounded-md border p-3 pr-10 text-sm outline-none transition-colors focus:border-[#21408E] ${error ? 'border-red-500' : 'border-slate-200'}`}
          {...props}
        />
        <button
          type="button"
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute right-3 flex items-center justify-center text-slate-400 hover:text-slate-600"
          onClick={() => setShow(!show)}
        >
          {show ? <FiEye size={18} /> : <FiEyeOff size={18} />}
        </button>
      </div>
      {error && <span role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-500">ⓘ {error}</span>}
    </div>
  );
});
PasswordInput.displayName = 'PasswordInput';