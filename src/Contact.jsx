export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 max-w-xl mx-auto">
      
      <h2 className="text-3xl font-bold text-center mb-6 neon-text">
        Contact
      </h2>

      <form className="space-y-4">
        <input className="w-full p-3 bg-gray-900 rounded" placeholder="Name" />
        <input className="w-full p-3 bg-gray-900 rounded" placeholder="Email" />
        <textarea className="w-full p-3 bg-gray-900 rounded" placeholder="Message" />
        <button className="w-full py-3 bg-blue-500 rounded">
          Send
        </button>
      </form>

    </section>
  );
}