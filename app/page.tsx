export default function Home() {
  return (
    <div className="bg-gray-900 min-h-screen font-sans text-gray-200 flex items-start justify-center pt-12">
      <div className="max-w-4xl w-full p-8 bg-gray-800 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold mb-4 text-center">
          All For One Assignment
        </h1>

        <p className="text-center mb-8 text-gray-400">
          Choose a page below to try each mini API challenge.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a href="/helloworld" className="p-4 bg-blue-600 text-white rounded text-center">
            Say Hello
          </a>

          <a href="/addtwonums" className="p-4 bg-green-600 text-white rounded text-center">
            Adding
          </a>

          <a href="/askquestion" className="p-4 bg-purple-600 text-white rounded text-center">
            Asking Questions
          </a>

          <a href="/guessit" className="p-4 bg-pink-600 text-white rounded text-center">
            Greater or Less
          </a>

          <a href="/madlib" className="p-4 bg-yellow-600 text-white rounded text-center">
            Madlib
          </a>

          <a href="/oddoreven" className="p-4 bg-indigo-600 text-white rounded text-center">
            Odd or Even
          </a>

          <a href="/reverseit" className="p-4 bg-teal-600 text-white rounded text-center">
            Reverse It (AlphaNumeric)
          </a>

          <a href="/numreverse" className="p-4 bg-orange-600 text-white rounded text-center">
            Reverse It (Numbers Only)
          </a>

          <a href="/magic8ball" className="p-4 bg-gray-600 text-white rounded text-center">
            Magic 8 Ball
          </a>

          <a href="/restrauntpicker" className="p-4 bg-red-600 text-white rounded text-center">
            Restaurant Picker
          </a>
        </div>
      </div>
    </div>
  );
}