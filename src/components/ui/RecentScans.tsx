
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Clock, Eye, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export interface ScanRecord {
  id: string;
  imageUrl: string;
  produceType: string;
  name: string;
  timestamp: number;
  freshness: string;
}

const RecentScans = () => {
  const [recentScans, setRecentScans] = useState<ScanRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  
  const loadSavedScans = () => {
    setIsLoading(true);
    try {
      const savedScans = localStorage.getItem('recentScans');
      if (savedScans) {
        setRecentScans(JSON.parse(savedScans));
      }
    } catch (error) {
      console.error('Failed to load recent scans:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    // Load saved scans from localStorage
    loadSavedScans();
    
    // Add event listener for when a new scan is added
    const handleScanAdded = () => {
      console.log('Scan added event received');
      loadSavedScans();
    };
    
    window.addEventListener('scanAdded', handleScanAdded);
    
    return () => {
      window.removeEventListener('scanAdded', handleScanAdded);
    };
  }, []);
  
  const handleDeleteScan = (id: string) => {
    const updatedScans = recentScans.filter(scan => scan.id !== id);
    setRecentScans(updatedScans);
    localStorage.setItem('recentScans', JSON.stringify(updatedScans));
    
    toast({
      title: "Scan removed",
      description: "The scan has been removed from your history",
      duration: 3000,
    });
  };
  
  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 animate-pulse">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="aspect-square rounded-lg bg-slate-200/80"></div>
        ))}
      </div>
    );
  }
  
  if (recentScans.length === 0) {
    return (
      <div className="text-center py-6 px-4 bg-slate-100/60 rounded-lg">
        <Clock className="h-10 w-10 text-slate-400 mx-auto mb-3" />
        <p className="text-slate-600 mb-1">No recent scans</p>
        <p className="text-slate-500 text-sm">Scans will appear here after your first produce analysis</p>
      </div>
    );
  }
  
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {recentScans.slice(0, 6).map((scan) => (
        <div key={scan.id} className="aspect-square rounded-lg overflow-hidden relative group shadow-md depth-card">
          <img 
            src={scan.imageUrl} 
            alt={scan.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/80 via-transparent to-transparent opacity-100 transition-opacity">
            <div className="absolute bottom-2 left-2 right-2">
              <p className="text-white text-xs font-medium truncate">{scan.name}</p>
              <div className="flex justify-between items-center mt-1">
                <span className="text-amber-300 text-xs">{scan.freshness}</span>
                <span className="text-white/70 text-xs">{formatTimestamp(scan.timestamp)}</span>
              </div>
            </div>
          </div>
          <div className="absolute inset-0 bg-indigo-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-sm">
            <Button size="sm" variant="secondary" className="text-xs shadow-md">
              <Eye className="h-3 w-3 mr-1" />
              View
            </Button>
            <Button 
              size="sm" 
              variant="ghost" 
              className="text-xs text-white bg-red-500/20 hover:bg-red-500/30"
              onClick={() => handleDeleteScan(scan.id)}
            >
              <Trash2 className="h-3 w-3 mr-1" />
              Delete
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecentScans;
