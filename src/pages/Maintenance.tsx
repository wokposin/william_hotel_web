const MaintenancePage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full text-center bg-white shadow-lg rounded-2xl p-8">
        
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 flex items-center justify-center rounded-full bg-yellow-100 animate-pulse">
            <span className="text-3xl">🛠️</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-semibold text-gray-800 mb-2">
          Under Maintenance
        </h1>

        {/* Message */}
        <p className="text-gray-500 mb-6">
          We're currently performing some updates to improve your experience on
          WCHS portal. Please check back shortly.
        </p>

        {/* Optional status */}
        <div className="text-sm text-gray-400 mb-6">
          ⚡ System upgrade in progress...
        </div>

        {/* Button */}
        <button
          onClick={() => window.location.reload()}
          className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition"
        >
          Retry
        </button>

        {/* Footer */}
        <p className="mt-6 text-xs text-gray-400">
          © {new Date().getFullYear()} Williams Court Hotel
        </p>
      </div>
    </div>
  );
};

export default MaintenancePage;