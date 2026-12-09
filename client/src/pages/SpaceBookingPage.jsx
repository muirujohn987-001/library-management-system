import { useState } from 'react';

function SpaceBookingPage() {
  const [today] = useState(() => new Date().toISOString().split('T')[0]);

  const [formData, setFormData] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
  });

  const [message, setMessage] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (formData.endTime <= formData.startTime) {
      setMessage('End time must be later than start time.');
      return;
    }

    setMessage('Booking form submitted successfully!');
    console.log('Booking details:', formData);
  }

  return (
    <main className="mx-auto max-w-lg p-6">
      <h1 className="mb-6 text-3xl font-bold">
        Book a Study Space
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="space" className="mb-2 block font-medium">
            Select a space
          </label>

          <select
            id="space"
            name="space"
            value={formData.space}
            onChange={handleChange}
            required
            className="w-full rounded-lg border p-3"
          >
            <option value="">Choose a study space</option>
            <option value="Study Room 1">Study Room 1</option>
            <option value="Study Room 2">Study Room 2</option>
            <option value="Group Study Room">Group Study Room</option>
          </select>
        </div>

        <div>
          <label htmlFor="date" className="mb-2 block font-medium">
            Booking date
          </label>

          <input
            id="date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={today}
            required
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label htmlFor="startTime" className="mb-2 block font-medium">
            Start time
          </label>

          <input
            id="startTime"
            type="time"
            name="startTime"
            value={formData.startTime}
            onChange={handleChange}
            required
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label htmlFor="endTime" className="mb-2 block font-medium">
            End time
          </label>

          <input
            id="endTime"
            type="time"
            name="endTime"
            value={formData.endTime}
            onChange={handleChange}
            required
            className="w-full rounded-lg border p-3"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700"
        >
          Submit Booking
        </button>

        {message && (
          <p className="text-center text-sm font-medium" role="status">
            {message}
          </p>
        )}
      </form>
    </main>
  );
}

export default SpaceBookingPage;
