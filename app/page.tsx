import React from 'react';

const dbId = '90d9093b-f08c-41ba-8a39-b8de89436e7e';

export default function Home() {
  const [formState, setFormState] = React.useState({email: '', membershipTier: 'Basic', status: 'idle', message: ''});

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setFormState(prev => ({ ...prev, status: 'loading', message: '' }));

    try {
      const response = await fetch(`https://app.baget.ai/api/public/databases/${dbId}/rows`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: { email: formState.email, membershipTier: formState.membershipTier } }),
      });

      if (response.ok) {
        setFormState({ email: '', membershipTier: 'Basic', status: 'success', message: 'Thanks — we received your interest!' });
      } else {
        const errorData = await response.json();
        setFormState(prev => ({ ...prev, status: 'error', message: errorData.message || 'Submission failed. Try again.' }));
      }
    } catch (error) {
      setFormState(prev => ({ ...prev, status: 'error', message: 'Network error. Please try again later.' }));
    }
  }

  return (
    <main className="min-h-screen bg-white text-slate-900 px-4 py-12 max-w-4xl mx-auto">
      <section className="text-center mb-20">
        <h1 className="text-5xl font-extrabold mb-4 font-outfit">StoryHatch</h1>
        <p className="text-xl max-w-xl mx-auto mb-8">Curation and magic for your child's next favorite story.</p>

        <img src="images/cinematic-wide-shot-of-a-magical-childre.png" alt="Midnight at the Library Event Header" className="mx-auto rounded-lg shadow-lg max-w-full h-auto" />

        <p className="mt-6 text-lg italic">When the clock strikes twelve, the stories begin.</p>
      </section>

      <section className="bg-gradient-to-r from-purple-700 via-pink-600 to-orange-500 rounded-2xl p-8 text-white shadow-xl mb-20">
        <h2 className="text-3xl font-bold mb-6 font-outfit">Membership Plans</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-white/10 rounded-xl p-6 backdrop-blur-md shadow-md flex flex-col">
            <h3 className="font-semibold text-xl mb-2">Basic</h3>
            <p className="mb-4 flex-grow">Monthly digital curation and one event credit.</p>
            <p className="font-bold text-lg">$15 / month</p>
          </div>
          <div className="bg-white/10 rounded-xl p-6 backdrop-blur-md shadow-md flex flex-col">
            <h3 className="font-semibold text-xl mb-2">Storyteller</h3>
            <p className="mb-4 flex-grow">Physical books and two event credits plus exclusive author access.</p>
            <p className="font-bold text-lg">$35 / month</p>
          </div>
          <div className="bg-white/10 rounded-xl p-6 backdrop-blur-md shadow-md flex flex-col">
            <h3 className="font-semibold text-xl mb-2">Collector</h3>
            <p className="mb-4 flex-grow">Two curated hardcovers, unlimited event access, and signed editions.</p>
            <p className="font-bold text-lg">$65 / month</p>
          </div>
        </div>
      </section>

      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-6 font-outfit">Register Your Interest</h2>
        <p className="mb-4 max-w-xl">Sign up with your email and select your preferred membership tier to get updates and early access to our upcoming themed reading nights.</p>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-6">
          <div>
            <label htmlFor="email" className="block font-medium mb-1">Email Address</label>
            <input
              id="email"
              type="email"
              required
              value={formState.email}
              onChange={e => setFormState(prev => ({ ...prev, email: e.target.value }))}
              className="w-full rounded border border-gray-300 px-4 py-2 text-slate-900"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="membershipTier" className="block font-medium mb-1">Membership Tier</label>
            <select
              id="membershipTier"
              value={formState.membershipTier}
              onChange={e => setFormState(prev => ({ ...prev, membershipTier: e.target.value }))}
              className="w-full rounded border border-gray-300 px-4 py-2 text-slate-900"
            >
              <option value="Basic">Basic</option>
              <option value="Storyteller">Storyteller</option>
              <option value="Collector">Collector</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={formState.status === 'loading'}
            className="w-full bg-white text-purple-700 font-bold rounded py-3 hover:bg-gray-100 transition"
          >
            {formState.status === 'loading' ? 'Submitting...' : 'Submit Interest'}
          </button>

          {formState.status === 'success' && <p className="text-green-700 font-semibold mt-2">{formState.message}</p>}
          {formState.status === 'error' && <p className="text-red-600 font-semibold mt-2">{formState.message}</p>}
        </form>
      </section>

      <footer className="py-12 text-center text-sm text-gray-400">© 2026 StoryHatch. All rights reserved.</footer>
    </main>
  );
}
