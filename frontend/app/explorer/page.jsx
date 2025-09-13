import DataTable from "@/components/DataTable";
import Navbar from "@/components/Navbar";

export default function ExplorerPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">

        {/* Main Content Area */}
        <div className="px-6 py-8">
          <div className="max-w-7xl mx-auto">
            {/* Data Table Container */}
            <div className="bg-white rounded-xl shadow-lg border border-blue-100 overflow-hidden">
              
              <div className="p-6 bg-gradient-to-b from-blue-50/30 to-white">
                <DataTable />
              </div>
            </div>

          </div>
        </div>
      </main>
    </>
  );
}