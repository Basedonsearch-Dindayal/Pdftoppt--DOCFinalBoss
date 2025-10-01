import FileUpload from "@/components/FileUpload";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function Home() {
  return (
    <div className="min-h-[100vh] flex flex-col bg-gray-100">
      <Header />
      
      <div className=" min-h-[100vh] flex-1 flex flex-col items-center justify-center px-4 py-16">
        <div className="max-w-4xl w-full text-center space-y-8">
          <h1 className="text-5xl font-bold text-gray-900">
            Convert PDF to POWERPOINT
          </h1>
          
          <p className="text-xl text-gray-600">
            Convert your PDFs to POWERPOINT.
          </p>

          <div className="mt-12">
            <FileUpload />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}