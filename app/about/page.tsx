export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 text-center">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">About PharmaCare 💊</h1>
      <p className="text-gray-600 text-lg leading-relaxed mb-8">
        PharmaCare is your trusted online pharmacy. We provide a wide range of medicines
        and health products with fast delivery and expert pharmacist support.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: '🏥', title: '10+ Years', desc: 'of trusted service' },
          { icon: '📦', title: '500+ Products', desc: 'across all categories' },
          { icon: '😊', title: '50K+ Customers', desc: 'served and satisfied' },
        ].map(({ icon, title, desc }) => (
          <div key={title} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="text-4xl mb-2">{icon}</div>
            <h3 className="font-bold text-xl text-green-700">{title}</h3>
            <p className="text-gray-500 text-sm">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
