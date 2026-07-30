'use client';

import { useState, useTransition } from 'react';
import { login } from '../actions/auth.actions';
import { useRouter } from 'next/navigation';

export function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleSubmit = (formData: FormData) => {
    setError(null);
    startTransition(async () => {
      const email = formData.get('email') as string;
      const password = formData.get('password') as string;
      
      const result = await login({ email, password });
      
      if (!result.success) {
        setError(result.error);
      } else {
        router.push('/');
      }
    });
  };

  return (
    <form action={handleSubmit} className="flex flex-col gap-4 max-w-sm w-full mx-auto mt-20 p-6 border rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold text-center">TableFlow Login</h2>
      
      {error && <div className="p-3 text-sm text-red-500 bg-red-50 rounded">{error}</div>}
      
      <div className="flex flex-col gap-1">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required className="border p-2 rounded" disabled={isPending} />
      </div>
      
      <div className="flex flex-col gap-1">
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" required className="border p-2 rounded" disabled={isPending} />
      </div>
      
      <button type="submit" disabled={isPending} className="bg-black text-white p-2 rounded hover:bg-gray-800 disabled:opacity-50">
        {isPending ? 'Logging in...' : 'Sign In'}
      </button>
    </form>
  );
}
