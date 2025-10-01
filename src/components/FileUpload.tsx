"use client"

import { Button } from "@/components/ui/button"
import { Droplet, Upload } from "lucide-react"
import { useState, useRef } from "react"

export default function FileUpload() {
  const [isDragging, setIsDragging] = useState(false)
  // Create a ref to manage the hidden file input element for local uploads
  const fileInputRef = useRef<HTMLInputElement>(null)

  // --- Drag and Drop Event Handlers (for local files) ---

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault() // This is necessary to allow dropping
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    const files = e.dataTransfer.files
    if (files?.length) {
      console.log("Dropped local files:", files)
      // Add your file processing logic here
    }
  }

  // --- Local File Selection Handlers ---

  // Triggers the click event on the hidden file input
  const triggerFileSelect = () => {
    fileInputRef.current?.click()
  }

  // Handles the file selection after the local dialog closes
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files?.length) {
      console.log("Selected local files:", files)
      // Add your file processing logic here
    }
  }

  return (
    <div
      className="relative flex flex-col items-center justify-center p-8 transition-colors duration-300"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Hidden file input for local file selection */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept=".pdf"
        multiple
      />

      <div className="flex items-center gap-4">
        <Button
          onClick={triggerFileSelect}
          className="bg-blue-600 hover:bg-blue-700 text-white text-xl font-semibold px-16 py-8 rounded-lg shadow-lg"
        >
          Upload PDF file
        </Button>
      </div>

      <div className="mt-5 flex gap-2">
        {/* Button for Google Drive Upload */}
        <button
          type="button"
          onClick={() => alert("Google Drive upload feature will be added soon!")}
          aria-label="Upload from Google Drive"
          className="w-12 h-12 bg-blue-600 hover:bg-blue-700 transition-colors rounded-full flex items-center justify-center shadow-md"
        >
          <Upload className="w-6 h-6 text-white" />
        </button>

        {/* Button for Dropbox Upload */}
        <button
          type="button"
          onClick={() => alert("Dropbox upload feature will be added soon!")}
          aria-label="Upload from Dropbox"
          className="w-12 h-12 bg-blue-600 hover:bg-blue-700 transition-colors rounded-full flex items-center justify-center shadow-md"
        >
          <Droplet className="w-6 h-6 text-white" />
        </button>
      </div>

      <p className="mt-6 text-gray-500 text-md">
        or drop PDF here
      </p>

      {/* Drag-over overlay for visual feedback */}
      {isDragging && (
        <div className="pointer-events-none absolute inset-0 flex justify-center rounded-lg border-2 border-dashed border-blue-600 bg-blue-100/50">
          <p className="text-xl font-semibold text-blue-600">Drop PDF here</p>
        </div>
      )}
    </div>
  )
}