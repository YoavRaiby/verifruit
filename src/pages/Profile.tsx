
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
import { BarChart, LineChart, PieChart, Settings, User, History, ChevronLeft, ChevronRight, Camera, LogOut } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import type { ScanRecord } from "@/components/ui/RecentScans";

const Profile = () => {
  const { currentUser, updateUserProfile, logout } = useAuth();
  const [displayName, setDisplayName] = useState(currentUser?.displayName || "");
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const navigate = useNavigate();
  const { toast } = useToast();

  // Mock data for user activity and statistics
  const [recentScans, setRecentScans] = useState<ScanRecord[]>([]);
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
      <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <Tabs defaultValue="profile" onValueChange={setActiveTab} dir="rtl" className="w-full">
          <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-8">
            {/* Profile Card - Always visible */}
            <Card className="w-full md:w-80 lg:w-96 md:sticky md:top-24 h-fit border-2 border-primary/10 shadow-lg">
              <CardHeader className="text-center relative pb-2">
                <div className="flex justify-center mb-6">
                  <Avatar className="h-28 w-28 border-4 border-primary/10 ring-4 ring-background shadow-xl">
                    <AvatarImage src={currentUser?.photoURL || ""} alt={currentUser?.displayName || "משתמש"} />
                    <AvatarFallback className="text-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
                      {getInitials()}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <div className="absolute -top-2 -left-2">
                  <Badge variant="outline" className="bg-background border-primary/20 text-xs font-normal px-2 py-1">
                    משתמש רשום
                  </Badge>
                </div>
                <CardTitle className="text-2xl">{currentUser?.displayName || "משתמש"}</CardTitle>
                <CardDescription className="mt-1 text-sm">{currentUser?.email}</CardDescription>
              </CardHeader>
              <Separator className="mx-6 opacity-50" />
              <CardContent className="text-center space-y-4 pt-4">
                <div className="flex justify-center gap-6">
                  <div className="text-center">
                    <p className="text-2xl font-bold">{statistics.totalScans}</p>
                    <p className="text-xs text-muted-foreground">סריקות</p>
                  </div>
                  <Separator orientation="vertical" className="h-12" />
                  <div className="text-center">
                    <p className="text-2xl font-bold">{statistics.scansByCategory.fruits}</p>
                    <p className="text-xs text-muted-foreground">פירות</p>
                  </div>
                  <Separator orientation="vertical" className="h-12" />
                  <div className="text-center">
                    <p className="text-2xl font-bold">{statistics.scansByCategory.vegetables}</p>
                    <p className="text-xs text-muted-foreground">ירקות</p>
                  </div>
                </div>
                
                {statistics.totalScans > 0 && (
                  <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
                    <p className="text-sm font-medium mb-3 flex items-center gap-2">
                      <PieChart className="h-4 w-4 text-primary" />
                      סטטיסטיקה מהירה
                    </p>
                    <div className="flex flex-col gap-3 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">טריות ממוצעת:</span>
                        <span className="font-medium bg-primary/10 px-2 py-0.5 rounded-md text-primary">{statistics.averageFreshness}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">נסרק הכי הרבה:</span>
                        <span className="font-medium bg-primary/10 px-2 py-0.5 rounded-md text-primary">{statistics.mostScannedProduce}</span>
                      </div>
                    </div>
                  </div>
                )}
                
                <p className="text-sm text-muted-foreground pt-2 border-t border-border/40">
                  חבר מאז: {currentUser?.metadata?.creationTime 
                    ? new Date(currentUser.metadata.creationTime).toLocaleDateString('he-IL')
                    : "לא ידוע"}
                </p>
              </CardContent>
              <CardFooter className="flex flex-col gap-2">
                <Button
                  variant="default"
                  className="w-full gap-2 bg-gradient-to-r from-primary to-primary/80 hover:opacity-90"
                  onClick={() => navigate("/scan")}
                >
                  <Camera className="h-4 w-4" />
                  סריקה חדשה
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive gap-2"
                  onClick={handleSignOut}
                >
                  <LogOut className="h-4 w-4" />
                  התנתק
                </Button>
              </CardFooter>
            </Card>

            {/* Main Content Area */}
            <div className="flex-1">
              <TabsList className="w-full justify-start rounded-xl overflow-hidden border mb-6 p-1 bg-muted/40">
                <TabsTrigger 
                  value="profile" 
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg ${activeTab === 'profile' ? 
                    'bg-primary text-primary-foreground shadow-md data-[state=active]:bg-primary' : 
                    'bg-transparent hover:bg-muted data-[state=active]:bg-transparent'}`}
                >
                  <User className="h-4 w-4" />
                  פרופיל
                </TabsTrigger>
                <TabsTrigger 
                  value="activity" 
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg ${activeTab === 'activity' ? 
                    'bg-primary text-primary-foreground shadow-md data-[state=active]:bg-primary' : 
                    'bg-transparent hover:bg-muted data-[state=active]:bg-transparent'}`}
                >
                  <History className="h-4 w-4" />
                  פעילות אחרונה
                </TabsTrigger>
                <TabsTrigger 
                  value="statistics" 
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg ${activeTab === 'statistics' ? 
                    'bg-primary text-primary-foreground shadow-md data-[state=active]:bg-primary' : 
                    'bg-transparent hover:bg-muted data-[state=active]:bg-transparent'}`}
                >
                  <BarChart className="h-4 w-4" />
                  סטטיסטיקות
                </TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile" className="space-y-6 mt-2 focus-visible:outline-none focus-visible:ring-0 data-[state=active]:animate-in">
                <Card className="border-2 border-muted overflow-hidden shadow-md">
                  <CardHeader className="bg-muted/30">
                    <CardTitle className="flex items-center gap-2 text-right">
                      <User className="h-5 w-5 text-primary" />
                      עריכת פרופיל
                    </CardTitle>
                    <CardDescription className="text-right">
                      עדכן את המידע האישי שלך
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <form onSubmit={handleUpdateProfile} className="space-y-4 text-right">
                      <div className="space-y-2">
                        <Label htmlFor="displayName" className="text-right block">שם תצוגה</Label>
                        <Input
                          id="displayName"
                          value={displayName}
                          onChange={(e) => setDisplayName(e.target.value)}
                          className="text-right focus-visible:ring-primary"
                          dir="rtl"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-right block">אימייל</Label>
                        <Input
                          id="email"
                          value={currentUser?.email || ""}
                          disabled
                          className="bg-muted/50 text-right"
                          dir="rtl"
                        />
                        <p className="text-xs text-muted-foreground text-right">
                          לא ניתן לשנות את האימייל
                        </p>
                      </div>

                      <Button 
                        type="submit" 
                        disabled={isLoading} 
                        className="w-full mt-4 bg-gradient-to-r from-primary to-primary/80 hover:opacity-90"
                      >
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

                <Card className="border-2 border-muted overflow-hidden shadow-md">
                  <CardHeader className="bg-muted/30">
                    <CardTitle className="flex items-center gap-2 text-right">
                      <Settings className="h-5 w-5 text-primary" />
                      העדפות אישיות
                    </CardTitle>
                    <CardDescription className="text-right">
                      התאם את החוויה שלך באפליקציה
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6 pt-6">
                    <div className="space-y-3">
                      <Label className="text-right block">קטגוריה מועדפת</Label>
                      <div className="flex gap-2 mt-2 justify-end">
                        <Badge variant="outline" className="cursor-pointer hover:bg-primary/10 py-1.5 px-4 transition-colors">פירות</Badge>
                        <Badge variant="secondary" className="cursor-pointer hover:bg-primary/10 py-1.5 px-4 border-2 border-primary/20 transition-colors">ירקות</Badge>
                      </div>
                    </div>
                    
                    <Separator className="my-2" />
                    
                    <div className="space-y-3">
                      <Label className="text-right block">מצב סריקה</Label>
                      <div className="flex flex-wrap gap-2 mt-2 justify-end">
                        <Badge variant="outline" className="cursor-pointer hover:bg-primary/10 py-1.5 px-4 transition-colors">מהיר</Badge>
                        <Badge variant="secondary" className="cursor-pointer hover:bg-primary/10 py-1.5 px-4 border-2 border-primary/20 transition-colors">רגיל</Badge>
                        <Badge variant="outline" className="cursor-pointer hover:bg-primary/10 py-1.5 px-4 transition-colors">מדויק</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Activity Tab */}
              <TabsContent value="activity" className="mt-2 focus-visible:outline-none focus-visible:ring-0 data-[state=active]:animate-in">
                <Card className="border-2 border-muted overflow-hidden shadow-md">
                  <CardHeader className="bg-muted/30 flex flex-row items-center justify-between">
                    <div className="text-right w-full">
                      <CardTitle className="flex items-center gap-2 justify-end">
                        <History className="h-5 w-5 text-primary" />
                        פעילות אחרונה
                      </CardTitle>
                      <CardDescription className="text-right">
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
                  <CardContent className="pt-6">
                    {recentScans.length === 0 ? (
                      <div className="text-center py-12 bg-muted/5 rounded-lg border border-dashed border-muted">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted/20 flex items-center justify-center">
                          <History className="h-8 w-8 text-muted-foreground/50" />
                        </div>
                        <p className="text-muted-foreground mb-2">אין פעילות אחרונה</p>
                        <p className="text-sm">סרוק פריטים כדי לראות אותם כאן</p>
                        <Button 
                          variant="link" 
                          onClick={() => navigate('/scan')} 
                          className="mt-2 text-primary"
                        >
                          לסריקה חדשה
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-3 w-full">
                        {recentScans.map((scan, index) => (
                          <div key={scan.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-accent transition-colors border border-border/50">
                            <div className="h-16 w-16 rounded-md overflow-hidden shadow-md">
                              <img 
                                src={scan.imageUrl} 
                                alt={scan.name} 
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                                <p className="font-medium truncate text-right">{scan.name}</p>
                                <p className="text-xs text-muted-foreground">
                                  לפני {getTimeAgo(scan.timestamp)}
                                </p>
                              </div>
                              <div className="flex items-center mt-1 text-sm justify-end">
                                <span className="font-medium ml-1">{scan.freshness}</span>
                                <span className="text-muted-foreground mr-1 ml-2">טריות:</span>
                                <span className={`inline-block h-2 w-2 rounded-full ${
                                  parseInt(scan.freshness) > 80 ? 'bg-green-500' : 
                                  parseInt(scan.freshness) > 50 ? 'bg-amber-500' : 'bg-red-500'
                                }`}></span>
                              </div>
                            </div>
                          </div>
                        ))}
                        
                        {recentScans.length > 5 && (
                          <div className="flex justify-center pt-4">
                            <Button variant="outline" size="sm" className="gap-1">
                              <ChevronLeft className="h-4 w-4" />
                              הצג עוד
                              <ChevronRight className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Statistics Tab */}
              <TabsContent value="statistics" className="mt-2 focus-visible:outline-none focus-visible:ring-0 data-[state=active]:animate-in">
                <Card className="border-2 border-muted overflow-hidden shadow-md">
                  <CardHeader className="bg-muted/30">
                    <CardTitle className="flex items-center gap-2 text-right">
                      <BarChart className="h-5 w-5 text-primary" />
                      סטטיסטיקות סריקה
                    </CardTitle>
                    <CardDescription className="text-right">
                      נתונים מפורטים על הסריקות שלך
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6">
                    {statistics.totalScans === 0 ? (
                      <div className="text-center py-12 bg-muted/5 rounded-lg border border-dashed border-muted">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted/20 flex items-center justify-center">
                          <BarChart className="h-8 w-8 text-muted-foreground/50" />
                        </div>
                        <p className="text-muted-foreground mb-2">אין מספיק נתונים</p>
                        <p className="text-sm">סרוק פריטים כדי לקבל סטטיסטיקות מפורטות</p>
                        <Button 
                          variant="link" 
                          onClick={() => navigate('/scan')} 
                          className="mt-2 text-primary"
                        >
                          לסריקה חדשה
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="bg-gradient-to-br from-muted/30 to-muted/10 rounded-xl p-5 text-center border border-primary/10 shadow-sm">
                            <BarChart className="h-8 w-8 mx-auto mb-2 text-primary" />
                            <h3 className="text-xl font-bold">{statistics.totalScans}</h3>
                            <p className="text-sm text-muted-foreground">סה"כ סריקות</p>
                          </div>
                          <div className="bg-gradient-to-br from-muted/30 to-muted/10 rounded-xl p-5 text-center border border-primary/10 shadow-sm">
                            <PieChart className="h-8 w-8 mx-auto mb-2 text-primary" />
                            <h3 className="text-xl font-bold">{statistics.averageFreshness}</h3>
                            <p className="text-sm text-muted-foreground">טריות ממוצעת</p>
                          </div>
                          <div className="bg-gradient-to-br from-muted/30 to-muted/10 rounded-xl p-5 text-center border border-primary/10 shadow-sm">
                            <LineChart className="h-8 w-8 mx-auto mb-2 text-primary" />
                            <h3 className="text-xl font-bold">{statistics.mostScannedProduce}</h3>
                            <p className="text-sm text-muted-foreground">נסרק לעיתים קרובות</p>
                          </div>
                        </div>
                        
                        <div className="bg-muted/5 p-5 rounded-lg border border-muted">
                          <h3 className="text-lg font-medium mb-3 text-right">התפלגות לפי קטגוריה</h3>
                          <div className="h-8 w-full bg-muted rounded-full overflow-hidden shadow-inner">
                            {statistics.scansByCategory.fruits + statistics.scansByCategory.vegetables > 0 && (
                              <div 
                                className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full"
                                style={{ 
                                  width: `${(statistics.scansByCategory.fruits / (statistics.scansByCategory.fruits + statistics.scansByCategory.vegetables)) * 100}%` 
                                }}
                              ></div>
                            )}
                          </div>
                          <div className="flex justify-between mt-3 text-sm">
                            <div className="flex items-center">
                              <span className="h-3 w-3 bg-muted-foreground rounded-full inline-block ml-2"></span>
                              <span>ירקות ({statistics.scansByCategory.vegetables})</span>
                            </div>
                            <div className="flex items-center">
                              <span className="h-3 w-3 bg-primary rounded-full inline-block ml-2"></span>
                              <span>פירות ({statistics.scansByCategory.fruits})</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="bg-muted/5 p-5 rounded-lg border border-muted">
                          <h3 className="text-lg font-medium mb-3 text-right">פעילות אחרונה</h3>
                          <div className="space-y-2 text-right">
                            {recentScans.slice(0, 5).map((scan, idx) => (
                              <div key={idx} className="flex justify-between items-center py-2 border-b border-border/40 last:border-0">
                                <div className="flex items-center">
                                  <span 
                                    className={`inline-block h-3 w-3 rounded-full ml-2 ${
                                      parseInt(scan.freshness) > 80 ? 'bg-green-500' : 
                                      parseInt(scan.freshness) > 50 ? 'bg-amber-500' : 'bg-red-500'
                                    }`}
                                  ></span>
                                  <span className="text-sm font-medium">{scan.freshness}</span>
                                </div>
                                <span className="font-medium">{scan.name}</span>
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
