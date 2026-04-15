export default function Home() {
  return (
    <main className="min-h-screen bg-white">

      {/* Header */}
      <header className="flex justify-between items-center p-6 border-b">
        <h1 className="text-2xl font-bold text-green-700">
          NomadStay
        </h1>

        <div className="space-x-4">
          <button className="text-gray-700">
            Inloggen
          </button>

          <button className="bg-orange-500 text-white px-4 py-2 rounded-lg">
            Verhuren
          </button>
        </div>
      </header>

      {/* Hero section */}
      <section className="text-center py-20 bg-green-700 text-white">

        <h2 className="text-4xl font-bold mb-4">
          NomadStay
        </h2>

        <p className="text-xl mb-8">
          Boek je vrijheid
        </p>

        {/* Zoekbalk */}
        <div className="bg-white p-4 rounded-xl shadow-lg inline-flex gap-4">

          <input
            type="text"
            placeholder="Waar wil je heen?"
            className="border p-2 rounded-lg"
          />

          <input
            type="date"
            className="border p-2 rounded-lg"
          />

          <input
            type="date"
            className="border p-2 rounded-lg"
          />

          <button className="bg-orange-500 text-white px-6 py-2 rounded-lg">
            Zoek
          </button>

        </div>

      </section>

      {/* Popular regions */}
      <section className="p-10">

        <h3 className="text-2xl font-bold mb-6">
          Populaire regio’s
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          <div className="bg-gray-100 p-6 rounded-xl text-center">
            Veluwe
          </div>

          <div className="bg-gray-100 p-6 rounded-xl text-center">
            Zeeland
          </div>

          <div className="bg-gray-100 p-6 rounded-xl text-center">
            Friesland
          </div>

          <div className="bg-gray-100 p-6 rounded-xl text-center">
            Limburg
          </div>

        </div>

      </section>

    </main>
  );
}
