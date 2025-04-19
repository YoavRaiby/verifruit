
import React, { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useNavigate } from "react-router-dom";
import ProducePageLayout from "@/components/layout/ProducePageLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { BarChart, LineChart, PieChart } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

const Profile = () => {
  const { currentUser, updateUserProfile, logout } = useAuth();
  const [displayName, setDisplayName] = useState(currentUser?.displayName || "");
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const navigate = useNavigate();
  const { toast } = useToast();

  // Mock data for user activity and statistics
  const [recentScans, setRecentScans] = useState<any[]>([]);
  const [statistics, setStatistics] = useState({
    totalScans: 0,
    averageFreshness: "0%",
    mostScannedProduce: "-",
    scansByCategory: { fruits: 0, vegetables: 0 }
  });

  useEffect(() => {
    // Fetch recent scans from localStorage
    try {
      const savedScans = localStorage.getItem('recentScans');
      if (savedScans) {
        const scans = JSON.parse(savedScans);
        setRecentScans(scans);
        
        // Calculate statistics from scans
        if (scans.length > 0) {
          // Total scans
          const totalScans = scans.length;
          
          // Average freshness calculation
          const freshValues = scans.map(scan => parseInt(scan.freshness));
          const avgFreshness = Math.round(freshValues.reduce((a, b) => a + b, 0) / freshValues.length);
          
          // Most scanned produce type
          const produceCount: Record<string, number> = {};
          scans.forEach(scan => {
            produceCount[scan.name] = (produceCount[scan.name] || 0) + 1;
          });
          const mostScanned = Object.entries(produceCount).sort((a, b) => b[1] - a[1])[0]?.[0] || "-";
          
          // Scans by category
          const fruits = scans.filter(scan => 
            ["apple", "banana", "avocado", "strawberry", "mango", "pineapple", "kiwi", "grape"].includes(scan.produceType)
          ).length;
          const vegetables = scans.filter(scan => 
            ["tomato", "carrot", "broccoli", "bell-pepper"].includes(scan.produceType)
          ).length;
          
          setStatistics({
            totalScans,
            averageFreshness: `${avgFreshness}%`,
            mostScannedProduce: mostScanned,
            scansByCategory: { fruits, vegetables }
          });
        }
      }
    } catch (error) {
      console.error('Error loading scan data:', error);
    }
  }, []);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!displayName.trim()) return;
    
    try {
      setIsLoading(true);
      await updateUserProfile(displayName);
      
      toast({
        title: "פרופיל עודכן",
        description: "המידע האישי שלך עודכן בהצלחה",
        duration: 3000,
      });
    } catch (error) {
      console.error(error);
      
      toast({
        title: "שגיאה בעדכון",
        description: "לא ניתן היה לעדכן את הפרופיל, נסה שוב מאוחר יותר",
        variant: "destructive",
        duration: 3000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error(error);
      
      toast({
        title: "שגיאה בהתנתקות",
        description: "לא ניתן היה לבצע התנתקות, נסה שוב מאוחר יותר",
        variant: "destructive",
        duration: 3000,
      });
    }
  };

  // Get initials for avatar fallback
  const getInitials = () => {
    if (!currentUser?.displayName) return "U";
    
    return currentUser.displayName
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  const getTimeAgo = (timestamp: number) => {
    const now = new Date();
    const scanDate = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - scanDate.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes} דקות`;
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)} שעות`;
    } else {
      return `${Math.floor(diffInMinutes / 1440)} ימים`;
    }
  };

  const clearScanHistory = () => {
    try {
      localStorage.removeItem('recentScans');
      setRecentScans([]);
      setStatistics({
        totalScans: 0,
        averageFreshness: "0%", 
        mostScannedProduce: "-",
        scansByCategory: { fruits: 0, vegetables: 0 }
      });
      
      toast({
        title: "היסטוריה נמחקה",
        description: "היסטוריית הסריקות שלך נמחקה בהצלחה",
        duration: 3000,
      });
    } catch (error) {
      console.error('Error clearing scan history:', error);
      
      toast({
        title: "שגיאה במחיקה",
        description: "לא ניתן היה למחוק את ההיסטוריה, נסה שוב מאוחר יותר",
        variant: "destructive",
        duration: 3000,
      });
    }
  };

  return (
    <ProducePageLayout title="הפרופיל שלי" category="fruits">
      <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <Tabs defaultValue="profile" onValueChange={setActiveTab} dir="rtl" className="w-full">
          <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-8">
            {/* Profile Card - Always visible */}
            <Card className="w-full md:w-80 lg:w-96 md:sticky md:top-24 h-fit">
              <CardHeader className="text-center">
                <div className="flex justify-center mb-4">
                  <Avatar className="h-24 w-24 border-4 border-primary/10">
                    <AvatarImage src={currentUser?.photoURL || ""} alt={currentUser?.displayName || "משתמש"} />
                    <AvatarFallback className="text-xl bg-primary text-primary-foreground">
                      {getInitials()}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <CardTitle>{currentUser?.displayName || "משתמש"}</CardTitle>
                <CardDescription className="mt-1">{currentUser?.email}</CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <div className="flex justify-center gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold">{statistics.totalScans}</p>
                    <p className="text-sm text-muted-foreground">סריקות</p>
                  </div>
                  <Separator orientation="vertical" className="h-12" />
                  <div className="text-center">
                    <p className="text-2xl font-bold">{statistics.scansByCategory.fruits}</p>
                    <p className="text-sm text-muted-foreground">פירות</p>
                  </div>
                  <Separator orientation="vertical" className="h-12" />
                  <div className="text-center">
                    <p className="text-2xl font-bold">{statistics.scansByCategory.vegetables}</p>
                    <p className="text-sm text-muted-foreground">ירקות</p>
                  </div>
                </div>
                
                {statistics.totalScans > 0 && (
                  <div className="bg-primary/5 p-4 rounded-lg">
                    <p className="text-sm font-medium mb-2">סטטיסטיקה מהירה</p>
                    <div className="flex flex-col gap-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">טריות ממוצעת:</span>
                        <span className="font-medium">{statistics.averageFreshness}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">נסרק הכי הרבה:</span>
                        <span className="font-medium">{statistics.mostScannedProduce}</span>
                      </div>
                    </div>
                  </div>
                )}
                
                <p className="text-sm text-muted-foreground pt-2 border-t border-border/40">
                  חבר מאז: {currentUser?.metadata?.creationTime 
                    ? new Date(currentUser.metadata.creationTime).toLocaleDateString()
                    : "לא ידוע"}
                </p>
              </CardContent>
              <CardFooter>
                <Button
                  variant="destructive"
                  className="w-full"
                  onClick={handleSignOut}
                >
                  התנתק
                </Button>
              </CardFooter>
            </Card>

            {/* Main Content Area */}
            <div className="flex-1">
              <TabsList className="w-full justify-start space-x-2 mb-6 bg-transparent h-auto p-0">
                <TabsTrigger 
                  value="profile" 
                  className={`px-5 py-2.5 rounded-md ${activeTab === 'profile' ? 'bg-primary text-primary-foreground shadow-md' : 'bg-muted hover:bg-muted/80'}`}
                >
                  פרופיל
                </TabsTrigger>
                <TabsTrigger 
                  value="activity" 
                  className={`px-5 py-2.5 rounded-md ${activeTab === 'activity' ? 'bg-primary text-primary-foreground shadow-md' : 'bg-muted hover:bg-muted/80'}`}
                >
                  פעילות אחרונה
                </TabsTrigger>
                <TabsTrigger 
                  value="statistics" 
                  className={`px-5 py-2.5 rounded-md ${activeTab === 'statistics' ? 'bg-primary text-primary-foreground shadow-md' : 'bg-muted hover:bg-muted/80'}`}
                >
                  סטטיסטיקות
                </TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile" className="space-y-6 mt-2">
                <Card>
                  <CardHeader>
                    <CardTitle>עריכת פרופיל</CardTitle>
                    <CardDescription>
                      עדכן את המידע האישי שלך
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleUpdateProfile} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="displayName">שם תצוגה</Label>
                        <Input
                          id="displayName"
                          value={displayName}
                          onChange={(e) => setDisplayName(e.target.value)}
                          className="text-right"
                          dir="rtl"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">אימייל</Label>
                        <Input
                          id="email"
                          value={currentUser?.email || ""}
                          disabled
                          className="bg-gray-50 text-right"
                          dir="rtl"
                        />
                        <p className="text-xs text-muted-foreground text-right">
                          לא ניתן לשנות את האימייל
                        </p>
                      </div>

                      <Button type="submit" disabled={isLoading} className="w-full mt-4">
                        {isLoading ? (
                          <span className="flex items-center gap-2">
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></span>
                            מעדכן...
                          </span>
                        ) : (
                          "עדכן פרופיל"
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>העדפות אישיות</CardTitle>
                    <CardDescription>
                      התאם את החוויה שלך באפליקציה
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>קטגוריה מועדפת</Label>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="outline" className="cursor-pointer hover:bg-primary/10 py-1.5 px-4">פירות</Badge>
                        <Badge variant="outline" className="cursor-pointer hover:bg-primary/10 py-1.5 px-4">ירקות</Badge>
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-2">
                      <Label>מצב סריקה</Label>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="outline" className="cursor-pointer hover:bg-primary/10 py-1.5 px-4">מהיר</Badge>
                        <Badge variant="secondary" className="cursor-pointer hover:bg-primary/10 py-1.5 px-4">רגיל</Badge>
                        <Badge variant="outline" className="cursor-pointer hover:bg-primary/10 py-1.5 px-4">מדויק</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Activity Tab */}
              <TabsContent value="activity" className="mt-2">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle>פעילות אחרונה</CardTitle>
                      <CardDescription>
                        הסריקות האחרונות שביצעת
                      </CardDescription>
                    </div>
                    {recentScans.length > 0 && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={clearScanHistory}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20"
                      >
                        נקה היסטוריה
                      </Button>
                    )}
                  </CardHeader>
                  <CardContent>
                    {recentScans.length === 0 ? (
                      <div className="text-center py-8">
                        <p className="text-muted-foreground mb-2">אין פעילות אחרונה</p>
                        <p className="text-sm">סרוק פריטים כדי לראות אותם כאן</p>
                      </div>
                    ) : (
                      <div className="space-y-4 w-full">
                        {recentScans.map((scan, index) => (
                          <div key={scan.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-accent transition-colors">
                            <div className="h-12 w-12 rounded-md overflow-hidden">
                              <img 
                                src={scan.imageUrl} 
                                alt={scan.name} 
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                                <p className="font-medium truncate">{scan.name}</p>
                                <p className="text-xs text-muted-foreground">
                                  לפני {getTimeAgo(scan.timestamp)}
                                </p>
                              </div>
                              <div className="flex items-center mt-1 text-sm">
                                <span className={`inline-block h-2 w-2 rounded-full mr-2 ${
                                  parseInt(scan.freshness) > 80 ? 'bg-green-500' : 
                                  parseInt(scan.freshness) > 50 ? 'bg-amber-500' : 'bg-red-500'
                                }`}></span>
                                <span className="text-muted-foreground">טריות:</span>
                                <span className="font-medium ml-1">{scan.freshness}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Statistics Tab */}
              <TabsContent value="statistics" className="mt-2">
                <Card>
                  <CardHeader>
                    <CardTitle>סטטיסטיקות סריקה</CardTitle>
                    <CardDescription>
                      נתונים מפורטים על הסריקות שלך
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {statistics.totalScans === 0 ? (
                      <div className="text-center py-8">
                        <p className="text-muted-foreground mb-2">אין מספיק נתונים</p>
                        <p className="text-sm">סרוק פריטים כדי לקבל סטטיסטיקות מפורטות</p>
                      </div>
                    ) : (
                      <div className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="bg-muted/50 rounded-lg p-4 text-center">
                            <BarChart className="h-8 w-8 mx-auto mb-2 text-primary" />
                            <h3 className="text-xl font-bold">{statistics.totalScans}</h3>
                            <p className="text-sm text-muted-foreground">סה"כ סריקות</p>
                          </div>
                          <div className="bg-muted/50 rounded-lg p-4 text-center">
                            <PieChart className="h-8 w-8 mx-auto mb-2 text-primary" />
                            <h3 className="text-xl font-bold">{statistics.averageFreshness}</h3>
                            <p className="text-sm text-muted-foreground">טריות ממוצעת</p>
                          </div>
                          <div className="bg-muted/50 rounded-lg p-4 text-center">
                            <LineChart className="h-8 w-8 mx-auto mb-2 text-primary" />
                            <h3 className="text-xl font-bold">{statistics.mostScannedProduce}</h3>
                            <p className="text-sm text-muted-foreground">נסרק לעיתים קרובות</p>
                          </div>
                        </div>
                        
                        <div>
                          <h3 className="text-lg font-medium mb-3">התפלגות לפי קטגוריה</h3>
                          <div className="h-8 w-full bg-muted rounded-full overflow-hidden">
                            {statistics.scansByCategory.fruits + statistics.scansByCategory.vegetables > 0 && (
                              <div 
                                className="h-full bg-primary rounded-full"
                                style={{ 
                                  width: `${(statistics.scansByCategory.fruits / (statistics.scansByCategory.fruits + statistics.scansByCategory.vegetables)) * 100}%` 
                                }}
                              ></div>
                            )}
                          </div>
                          <div className="flex justify-between mt-2 text-sm">
                            <div className="flex items-center">
                              <span className="h-3 w-3 bg-primary rounded-full inline-block mr-2"></span>
                              <span>פירות ({statistics.scansByCategory.fruits})</span>
                            </div>
                            <div className="flex items-center">
                              <span className="h-3 w-3 bg-muted-foreground rounded-full inline-block mr-2"></span>
                              <span>ירקות ({statistics.scansByCategory.vegetables})</span>
                            </div>
                          </div>
                        </div>
                        
                        <div>
                          <h3 className="text-lg font-medium mb-3">פעילות אחרונה</h3>
                          <div className="space-y-2">
                            {recentScans.slice(0, 5).map((scan, idx) => (
                              <div key={idx} className="flex justify-between items-center py-2 border-b border-border/40 last:border-0">
                                <span className="font-medium">{scan.name}</span>
                                <div className="flex items-center">
                                  <span 
                                    className={`inline-block h-2 w-2 rounded-full mr-2 ${
                                      parseInt(scan.freshness) > 80 ? 'bg-green-500' : 
                                      parseInt(scan.freshness) > 50 ? 'bg-amber-500' : 'bg-red-500'
                                    }`}
                                  ></span>
                                  <span className="text-sm">{scan.freshness}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </div>
          </div>
        </Tabs>
      </div>
    </ProducePageLayout>
  );
};

export default Profile;
