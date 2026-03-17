import { useEffect, useState } from "react";
import { BookOpen, Clock, AlertTriangle, Search, ArrowRight, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { AppLayout } from "@/components/AppLayout";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";

const MembersDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [myIssues, setMyIssues] = useState<any[]>([]);
  const [myReservations, setMyReservations] = useState<any[]>([]);
  const [overdueCount, setOverdueCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [reserveDialogOpen, setReserveDialogOpen] = useState(false);
  const [availableBooks, setAvailableBooks] = useState<any[]>([]);
  const [bookSearch, setBookSearch] = useState("");
  const [isReserving, setIsReserving] = useState(false);
  const [selectedBook, setSelectedBook] = useState<any | null>(null);

  useEffect(() => {
    if (!user?.id) return;
    const loadData = async () => {
      setLoading(true);
      const [issuesRes, reservationsRes] = await Promise.all([
        supabase
          .from("issues")
          .select("*, books(title, accession_number)")
          .eq("member_id", user.id)
          .eq("status", "active")
          .order('due_date', { ascending: true }),
        supabase
          .from("reservations")
          .select("*, books(title)")
          .eq("member_id", user.id)
          .eq("status", "pending"),
      ]);
      
      setMyIssues(issuesRes.data || []);
      setMyReservations(reservationsRes.data || []);

      const overdueRes = await supabase
        .from("issues")
        .select("id")
        .eq("member_id", user.id)
        .eq("status", "overdue");
      
      setOverdueCount(overdueRes.data?.length || 0);
      setLoading(false);
    };
    loadData();
  }, [user?.id]);

  const openReserveDialog = async () => {
    const { data } = await supabase
      .from("books")
      .select("*")
      .eq("status", "available")
      .limit(20);
    setAvailableBooks(data || []);
    setBookSearch("");
    setSelectedBook(null);
    setReserveDialogOpen(true);
  };

  const handleSearchBooks = async (query: string) => {
    setBookSearch(query);
    if (query.length < 2) {
      const { data } = await supabase
        .from("books")
        .select("*")
        .eq("status", "available")
        .limit(20);
      setAvailableBooks(data || []);
      return;
    }

    const { data } = await supabase
      .from("books")
      .select("*")
      .eq("status", "available")
      .or(
        `title.ilike.%${query}%,author.ilike.%${query}%,accession_number.ilike.%${query}%`
      )
      .limit(20);
    setAvailableBooks(data || []);
  };

  const handleReserveBook = async () => {
    if (!selectedBook || !user?.id) return;
    setIsReserving(true);

    const { error } = await supabase.from("reservations").insert({
      book_id: selectedBook.id,
      member_id: user.id,
      status: "pending",
    });

    setIsReserving(false);

    if (error) {
      if (error.code === "23505") {
        toast.error("A pending reservation already exists for this book.");
      } else {
        toast.error(error.message);
      }
      return;
    }

    toast.success("Book reserved successfully!");
    setReserveDialogOpen(false);
    setSelectedBook(null);
    
    // Reload reservations
    const { data } = await supabase
      .from("reservations")
      .select("*, books(title)")
      .eq("member_id", user.id)
      .eq("status", "pending");
    setMyReservations(data || []);
  };

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.user_metadata?.full_name || 'Member'}</h1>
            <p className="text-muted-foreground">Manage your borrowed books and reservations.</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => setReserveDialogOpen(true)} variant="outline" className="w-fit group">
              <Plus className="mr-2 h-4 w-4" />
              Reserve a Book
            </Button>
            <Button onClick={() => navigate("/catalog")} className="w-fit group">
              <Search className="mr-2 h-4 w-4" /> 
              Find a Book 
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Active Loans</CardTitle>
              <div className="p-2 bg-primary/10 rounded-full">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{myIssues.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Due within the next 14 days</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-amber-500 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Reserved</CardTitle>
              <div className="p-2 bg-amber-500/10 rounded-full">
                <Clock className="h-5 w-5 text-amber-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{myReservations.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Waiting for notification</p>
            </CardContent>
          </Card>

          <Card className={`border-l-4 shadow-sm ${overdueCount > 0 ? 'border-l-destructive bg-destructive/5' : 'border-l-muted'}`}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Overdue</CardTitle>
              <div className={`p-2 rounded-full ${overdueCount > 0 ? 'bg-destructive/10' : 'bg-muted'}`}>
                <AlertTriangle className={`h-5 w-5 ${overdueCount > 0 ? 'text-destructive' : 'text-muted-foreground'}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${overdueCount > 0 ? 'text-destructive' : ''}`}>{overdueCount}</div>
              <p className="text-xs text-muted-foreground mt-1">Please return as soon as possible</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Areas */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Current Loans Table */}
          <Card className="xl:col-span-2 shadow-sm overflow-hidden">
            <CardHeader className="bg-muted/30">
              <CardTitle>My Current Loans</CardTitle>
              <CardDescription>A list of books currently in your possession.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              {myIssues.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/10 hover:bg-transparent">
                      <TableHead className="pl-6">Book Title</TableHead>
                      <TableHead>Code</TableHead>
                      <TableHead className="text-right pr-6">Due Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {myIssues.map((issue) => (
                      <TableRow key={issue.id} className="hover:bg-muted/5 transition-colors">
                        <TableCell className="font-medium pl-6 py-4">{issue.books?.title}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="font-mono text-xs">
                            {issue.books?.accession_number}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right pr-6">
                           <span className={new Date(issue.due_date) < new Date() ? "text-destructive font-bold" : ""}>
                             {format(new Date(issue.due_date), 'MMM dd, yyyy')}
                           </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="py-12 text-center text-muted-foreground">
                   <BookOpen className="mx-auto h-12 w-12 opacity-20 mb-3" />
                   <p>You haven't borrowed any books yet.</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Pending Reservations List */}
          <Card className="shadow-sm">
            <CardHeader className="bg-muted/30">
              <CardTitle>Waitlist</CardTitle>
              <CardDescription>Books you've requested.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              {myReservations.length > 0 ? (
                <div className="space-y-4">
                  {myReservations.map((res) => (
                    <div key={res.id} className="flex items-center justify-between p-3 rounded-lg border bg-card">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">{res.books?.title}</p>
                        <p className="text-xs text-muted-foreground italic">Requested {format(new Date(res.requested_date), 'MMM dd')}</p>
                      </div>
                      <Badge variant="outline" className="ml-2 bg-amber-50 text-amber-700 border-amber-200 capitalize">
                        {res.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-8 text-center text-muted-foreground">
                   <Clock className="mx-auto h-10 w-10 opacity-20 mb-2" />
                   <p className="text-sm">No pending requests.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Reserve Book Dialog */}
        <Dialog open={reserveDialogOpen} onOpenChange={setReserveDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Reserve a Book</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Input
                  placeholder="Search by title, author, or accession number..."
                  value={bookSearch}
                  onChange={(e) => handleSearchBooks(e.target.value)}
                  className="w-full"
                />
              </div>
              {!selectedBook ? (
                <div className="border rounded-lg max-h-64 overflow-y-auto">
                  {availableBooks.length > 0 ? (
                    <Table>
                      <TableHeader>
                        <TableRow className="hover:bg-transparent">
                          <TableHead className="pl-4">Title</TableHead>
                          <TableHead>Author</TableHead>
                          <TableHead className="text-right pr-4">Action</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {availableBooks.map((book) => (
                          <TableRow key={book.id}>
                            <TableCell className="pl-4 font-medium">{book.title}</TableCell>
                            <TableCell>{book.author}</TableCell>
                            <TableCell className="text-right pr-4">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => setSelectedBook(book)}
                              >
                                Select
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  ) : (
                    <div className="p-8 text-center text-muted-foreground">
                      {bookSearch ? "No books found matching your search." : "No available books."}
                    </div>
                  )}
                </div>
              ) : (
                <div className="border rounded-lg p-4 bg-muted/50">
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">Selected Book</p>
                      <p className="text-lg font-semibold">{selectedBook.title}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground">Author</p>
                        <p className="font-medium">{selectedBook.author}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Accession #</p>
                        <p className="font-mono text-sm">{selectedBook.accession_number}</p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedBook(null)}
                      className="w-full"
                    >
                      Choose Another
                    </Button>
                  </div>
                </div>
              )}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setReserveDialogOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={handleReserveBook}
                disabled={!selectedBook || isReserving}
              >
                {isReserving ? "Reserving..." : "Confirm Reservation"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
};

export default MembersDashboard;