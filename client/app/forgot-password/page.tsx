'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // TODO: Backend integration - Connect to password reset API
    // Current: Form validation only
    // Future: POST /api/auth/forgot-password

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // For now, just show success message
    console.log('Password reset requested for:', email);
    setIsSubmitted(true);
    setIsLoading(false);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Success Message */}
          <div className="text-center mb-8">
            <Link href="/" className="inline-block mb-4">
              <h1 className="text-3xl font-bold text-foreground font-heading">
                D&D 2e RAG
              </h1>
            </Link>
            <div className="w-16 h-16 bg-primary/10 border border-primary rounded-sm mx-auto mb-4 flex items-center justify-center">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-xl text-foreground mb-2">Check Your Email</h2>
            <p className="text-muted-foreground">
              If an account exists for <strong className="text-foreground">{email}</strong>, you will receive password reset instructions shortly.
            </p>
          </div>

          <div className="bg-card border border-border p-6">
            <div className="space-y-4">
              <div className="p-3 bg-primary/10 border border-primary text-sm">
                <p className="text-foreground font-medium mb-2">What to do next:</p>
                <ul className="text-muted-foreground space-y-1 list-disc list-inside">
                  <li>Check your email inbox for a reset link</li>
                  <li>Check your spam folder if you don't see it</li>
                  <li>The link will expire in 24 hours</li>
                </ul>
              </div>

              <div className="pt-4 space-y-3">
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setEmail('');
                  }}
                  className="w-full px-4 py-3 bg-sidebar-accent hover:bg-sidebar-accent/80 text-sidebar-foreground border border-sidebar-border transition-colors"
                >
                  Try Another Email
                </button>
                <Link
                  href="/login"
                  className="block w-full px-4 py-3 text-center bg-primary hover:bg-primary/80 text-primary-foreground transition-colors"
                >
                  Return to Login
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-4 text-center">
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
              ← Back to Chat
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block mb-4">
            <h1 className="text-3xl font-bold text-foreground font-heading">
              D&D 2e RAG
            </h1>
          </Link>
          <h2 className="text-xl text-foreground mb-2">Reset Your Password</h2>
          <p className="text-muted-foreground">
            Enter your email address and we'll send you instructions to reset your password
          </p>
        </div>

        {/* Reset Form */}
        <div className="bg-card border border-border p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-destructive/10 border border-destructive text-destructive text-sm">
                {error}
              </div>
            )}

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 bg-input text-foreground border border-input focus:border-ring focus:outline-none"
                placeholder="your.email@example.com"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full px-4 py-3 bg-primary hover:bg-primary/80 text-primary-foreground font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                'Sending instructions...'
              ) : (
                <>
                  <Mail className="w-4 h-4" />
                  Send Reset Instructions
                </>
              )}
            </button>
          </form>
        </div>

        {/* Back to Login */}
        <div className="mt-6 text-center">
          <p className="text-muted-foreground">
            Remember your password?{' '}
            <Link href="/login" className="text-accent hover:text-accent/80 font-medium">
              Sign in instead
            </Link>
          </p>
        </div>

        {/* Back to Home */}
        <div className="mt-4 text-center">
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
            ← Back to Chat
          </Link>
        </div>
      </div>
    </div>
  );
}
