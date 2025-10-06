export default function SignupPage() {
  return (
    <div className="container-responsive py-16">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6">Sign up</h1>
      <form className="max-w-md space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">Full name</label>
          <input
            id="name"
            type="text"
            required
            className="w-full rounded-md border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 px-3 py-2"
            placeholder="Alex Doe"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
          <input
            id="email"
            type="email"
            required
            className="w-full rounded-md border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 px-3 py-2"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">Password</label>
          <input
            id="password"
            type="password"
            required
            className="w-full rounded-md border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 px-3 py-2"
            placeholder="••••••••"
          />
        </div>
        <button type="submit" className="rounded-md bg-indigo-600 text-white px-4 py-2 hover:bg-indigo-700">Create account</button>
        <p className="text-sm mt-2">Already have an account? <a className="underline" href="/login">Log in</a></p>
      </form>
    </div>
  );
}
