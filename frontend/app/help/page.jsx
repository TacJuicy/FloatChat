export default function HelpPage() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-6">
      <div className="w-full max-w-5xl bg-white shadow-lg rounded-2xl p-4">
        <h1 className="text-2xl font-bold mb-4 text-center">Argo Float Dashboard</h1>

        {/* Streamlit iframe */}
        <iframe
          src="http://localhost:8501"   // change this to your deployed Streamlit URL
          className="w-full h-[80vh] rounded-xl border"
        />
      </div>
    </div>
  );
}
