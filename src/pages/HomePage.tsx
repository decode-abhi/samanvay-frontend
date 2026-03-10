const HomePage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh]">

      <h1 className="text-5xl font-bold text-gray-800 mb-6">
        Find Your Dream Job
      </h1>

      <p className="text-gray-500 text-lg mb-6">
        AI Powered Resume Analyzer & Job Platform
      </p>

      <a
        href="/jobs"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        Browse Jobs
      </a>

    </div>
  );
};

export default HomePage;