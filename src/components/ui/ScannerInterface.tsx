
import React, { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Camera, UploadIcon, RefreshCw, ChevronRight, Check, X, AlertTriangle, ShieldCheck, Info, Clock, BarChart, Shuffle } from "lucide-react";
import AnalysisResults from "./AnalysisResults";
import { useToast } from "@/hooks/use-toast";
import { v4 as uuidv4 } from "uuid";

interface ScannerInterfaceProps {
  selectedCategory: string;
  selectedProduce: string | null;
}

const ScannerInterface: React.FC<ScannerInterfaceProps> = ({ selectedCategory, selectedProduce }) => {
  const [imageSrc, setImageSrc] = React.useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const [analysisResults, setAnalysisResults] = React.useState<any>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [scanHistory, setScanHistory] = React.useState<any[]>([]);
  const [isRetake, setIsRetake] = React.useState(false);
  const [isUploadActive, setIsUploadActive] = React.useState(false);
  const [isCameraActive, setIsCameraActive] = React.useState(false);
  const [cameraStream, setCameraStream] = React.useState<MediaStream | null>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  
  const startCamera = async () => {
    setIsCameraActive(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      setCameraStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      console.error("Error accessing camera:", err);
      setError("Failed to access camera. Please check your permissions.");
      setIsCameraActive(false);
    }
  };
  
  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
    }
    setIsCameraActive(false);
  };
  
  useEffect(() => {
    if (isCameraActive && !cameraStream) {
      startCamera();
    }
    return () => stopCamera();
  }, [isCameraActive]);
  
  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg');
      setImageSrc(dataUrl);
      stopCamera();
      setIsRetake(true);
    }
  };
  
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageSrc(reader.result as string);
        setIsUploadActive(false);
        setIsRetake(true);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const triggerFileInput = () => {
    setIsUploadActive(true);
    fileInputRef.current?.click();
  };
  
  const handleScan = async () => {
    if (!imageSrc) {
      setError("Please upload or capture an image first.");
      return;
    }
    
    setIsAnalyzing(true);
    setError(null);
    
    // Simulate analysis
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const fakeResults = {
      produceType: selectedProduce || "Unknown",
      freshness: "95%",
      isCorrectProduce: true,
      details: {
        color: "Vibrant",
        texture: "Firm",
        spotting: "Minimal",
        firmness: "High",
      },
      estimate: "Best consumed within 3 days",
    };
    
    setAnalysisResults(fakeResults);
    setIsAnalyzing(false);
    
    // Save scan
    const newScan = {
      id: uuidv4(),
      imageUrl: imageSrc,
      produceType: selectedProduce || "Unknown",
      name: selectedProduce || "Unknown Produce",
      timestamp: Date.now(),
      freshness: fakeResults.freshness,
    };
    
    const updatedScans = [newScan, ...scanHistory];
    setScanHistory(updatedScans);
    localStorage.setItem('recentScans', JSON.stringify(updatedScans));
    
    // Dispatch event for RecentScans component
    window.dispatchEvent(new Event('scanAdded'));
    
    toast({
      title: "Scan Complete",
      description: `Your ${selectedCategory} scan is complete.`,
    });
  };
  
  const handleRetake = () => {
    setImageSrc(null);
    setAnalysisResults(null);
    setError(null);
    setIsRetake(false);
    setIsCameraActive(false);
    startCamera();
  };
  
  const handleReset = () => {
    setImageSrc(null);
    setAnalysisResults(null);
    setError(null);
    setIsRetake(false);
    setIsUploadActive(false);
    setIsCameraActive(false);
    stopCamera();
  };
  
  return (
    <div className="flex flex-col space-y-6">
      {/* Image Input Section */}
      {!imageSrc && !isRetake && (
        <div className="flex flex-col items-center justify-center bg-secondary rounded-xl p-6 space-y-4 text-center">
          <h3 className="text-lg font-medium">Upload or Capture Image</h3>
          <div className="flex gap-4">
            <Button onClick={triggerFileInput} variant="outline" className="group">
              <UploadIcon className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
              Upload
            </Button>
            
            {!isCameraActive && (
              <Button onClick={startCamera} variant="default" className="group">
                <Camera className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
                Take Photo
              </Button>
            )}
            
            {isCameraActive && (
              <Button onClick={captureImage} variant="default" className="group">
                <Camera className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform duration-300" />
                Capture
              </Button>
            )}
          </div>
          
          {isCameraActive && (
            <div className="relative w-full max-w-md aspect-video overflow-hidden rounded-lg">
              <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline></video>
            </div>
          )}
          
          <canvas ref={canvasRef} style={{ display: 'none' }}></canvas>
          
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
            ref={fileInputRef}
          />
        </div>
      )}
      
      {/* Image Preview Section */}
      {imageSrc && (
        <div className="relative">
          <img
            src={imageSrc}
            alt="Produce to be scanned"
            className="w-full rounded-xl shadow-md aspect-square object-cover"
          />
          <div className="absolute top-2 left-2 flex gap-2">
            <Button size="sm" variant="secondary" onClick={handleRetake}>
              <RefreshCw className="mr-2 h-4 w-4" />
              Retake
            </Button>
            <Button size="sm" variant="ghost" className="bg-red-500/20 hover:bg-red-500/30 text-white" onClick={handleReset}>
              <X className="mr-2 h-4 w-4" />
              Reset
            </Button>
          </div>
        </div>
      )}
      
      {/* Error Display */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error:</strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}
      
      {/* Analysis Section */}
      {imageSrc && !analysisResults && (
        <div className="flex flex-col items-center space-y-4">
          <Button onClick={handleScan} disabled={isAnalyzing} className="w-full max-w-md">
            {isAnalyzing ? (
              <>
                Analyzing...
                <Clock className="ml-2 h-4 w-4 animate-spin" />
              </>
            ) : (
              <>
                Analyze Produce
                <ChevronRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
          
          {selectedProduce && (
            <Link to={`/fruits/avocado`} state={{ scanResults: {
              produceType: selectedProduce || "Unknown",
              freshness: ["Perfect", "Good", "Okay"][Math.floor(Math.random() * 3)],
              ripeness: ["Ripe", "Underripe", "Overripe"][Math.floor(Math.random() * 3)],
              details: {
                color: "Vibrant",
                texture: "Firm",
                spotting: "Minimal",
                firmness: "High",
              },
              estimate: "Best consumed within 3 days",
            } }}>
              <Button variant="link">
                View {selectedProduce} Guide
              </Button>
            </Link>
          )}
        </div>
      )}
      
      {/* Analysis Results Section */}
      {analysisResults && (
        <AnalysisResults 
          results={analysisResults} 
          freshness={analysisResults.freshness} 
          isCorrectProduce={analysisResults.isCorrectProduce}
          details={analysisResults.details}
          onReset={handleReset} 
        />
      )}
    </div>
  );
};

export default ScannerInterface;
