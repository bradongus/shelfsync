import { useState, useEffect } from "react";
import { ArrowLeftRight, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { AppLayout } from "@/components/AppLayout";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const Circulation = () => {
  const { user } = useAuth();
  const [issues, setIssues] = useState<any[]>([]);
  const [books, setBooks] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [issueDialogOpen, setIssueDialogOpen] = useState(false);
  const [memberSearch, setMemberSearch] = useState("");
  const [bookSearch, setBookSearch] = useState("");
  const [selectedMember, setSelectedMember] = useState<any | null>(null);
  const [selectedBook, setSelectedBook] = useState<any | null>(null);
  const [tab, setTab] = useState<"active" | "returned">("active");

  const fetchData = async () => {
    const [issuesRes, booksRes, membersRes] = await Promise.all([
      supabase.from("issues").select("*, books(title, accession_number), member:profiles!issues_member_id_fkey(full_name)").order("created_at", { ascending: false }),
      supabase.from("books").select("*").eq("status", "available"),
      supabase.from("profiles").select("*"),
    ]);
    setIssues(issuesRes.data || []);
    setBooks(booksRes.data || []);
    setMembers(membersRes.data || []);
  };

  useEffect(() => { fetchData(); }, []);

  const activeIssues = issues.filter(i => i.status === "active" || i.status === "overdue");
  const returnedIssues = issues.filter(i => i.status === "returned");
  const displayedIssues = tab === "active" ? activeIssues : returnedIssues;

  const availableBooks = books.filter(b => b.title.toLowerCase().includes(bookSearch.toLowerCase()));
  const eligibleMembers = members.filter(m =>
    m.full_name.toLowerCase().includes(memberSearch.toLowerCase()) || m.email.toLowerCase().includes(memberSearch.toLowerCase())
  );

  const handleIssue = async () => {
    if (!selectedMember || !selectedBook || !user) {
      toast.error("Select both a member and a book");
      return;
    }
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    const { error } = await supabase.from("issues").insert({
      book_id: selectedBook.id,
      member_id: selectedMember.id,
      issued_by: user.id,
      due_date: dueDate.toISOString().split("T")[0],
      status: "active",
    });
    if (error) { toast.error(error.message); return; }

    await supabase.from("books").update({ status: "issued" }).eq("id", selectedBook.id);
    await supabase.from("activity_logs").insert({
      action: "Issue Book",
      performed_by: user.id,
      details: `Issued '${selectedBook.title}' (${selectedBook.accession_number}) to ${selectedMember.full_name}`,
    });

    setIssueDialogOpen(false);
    setSelectedMember(null);
    setSelectedBook(null);
    setMemberSearch("");
    setBookSearch("");
    toast.success(`"${selectedBook.title}" issued to ${selectedMember.full_name}`);
    fetchData();
  };

  const handleReturn = async (issue: any) => {
    const { error } = await supabase.from("issues").update({ status: "returned", returned_date: new Date().toISOString().split("T")[0] }).eq("id", issue.id);
    if (error) { toast.error(error.message); return; }
    await supabase.from("books").update({ status: "available" }).eq("id", issue.book_id);
    if (user) {
      await supabase.from("activity_logs").insert({
        action: "Return Book",
        performed_by: user.id,
        details: `Returned '${issue.books?.title}' (${issue.books?.accession_number}) from ${issue.member?.full_name}`,
      });
    }
    toast.success("Book marked as returned");
    fetchData();
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Circulation</h1>
            <p className="text-sm text-muted-foreground mt-1">Issue and return books</p>
          </div>
          <Dialog open={issueDialogOpen} onOpenChange={setIssueDialogOpen}>
            <DialogTrigger asChild>
              <Button><ArrowLeftRight className="h-4 w-4 mr-2" />Issue Book</Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader><DialogTitle>Issue Book</DialogTitle></DialogHeader>
              <div className="space-y-6 py-4">
                <div className="space-y-2">
                  <Label className="text-sm font-semibold">1. Select Member</Label>
                  <Input placeholder="Search member by name or email..." value={memberSearch} onChange={e => { setMemberSearch(e.target.value); setSelectedMember(null); }} />
                  {memberSearch && !selectedMember && (
                    <div className="border border-border rounded-md max-h-32 overflow-auto">
                      {eligibleMembers.map(m => (
                        <button key={m.id} className="w-full text-left px-3 py-2 text-sm hover:bg-accent transition-colors" onClick={() => { setSelectedMember(m); setMemberSearch(m.full_name); }}>
                          <span className="font-medium">{m.full_name}</span>
                          <span className="text-muted-foreground ml-2">{m.email}</span>
                        </button>
                      ))}
                      {eligibleMembers.length === 0 && <p className="px-3 py-2 text-sm text-muted-foreground">No members found</p>}
                    </div>
                  )}
                  {selectedMember && (
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-status-available" />
                      <span className="font-medium">{selectedMember.full_name}</span>
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold">2. Select Book</Label>
                  <Input placeholder="Search available book by title..." value={bookSearch} onChange={e => { setBookSearch(e.target.value); setSelectedBook(null); }} />
                  {bookSearch && !selectedBook && (
                    <div className="border border-border rounded-md max-h-32 overflow-auto">
                      {availableBooks.map(b => (
                        <button key={b.id} className="w-full text-left px-3 py-2 text-sm hover:bg-accent transition-colors" onClick={() => { setSelectedBook(b); setBookSearch(b.title); }}>
                          <span className="font-mono text-xs text-muted-foreground mr-2">{b.accession_number}</span>
                          <span className="font-medium">{b.title}</span>
                        </button>
                      ))}
                      {availableBooks.length === 0 && <p className="px-3 py-2 text-sm text-muted-foreground">No available books found</p>}
                    </div>
                  )}
                  {selectedBook && (
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-status-available" />
                      <span className="font-mono text-xs">{selectedBook.accession_number}</span>
                      <span className="font-medium">{selectedBook.title}</span>
                    </div>
                  )}
                </div>
                <div className="bg-muted rounded-md p-3 text-sm text-muted-foreground">
                  Due date will be automatically set to <strong>14 days</strong> from today.
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIssueDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleIssue} disabled={!selectedMember || !selectedBook}>Issue Book</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex gap-2">
          <Button variant={tab === "active" ? "default" : "outline"} size="sm" onClick={() => setTab("active")}>Active Issues ({activeIssues.length})</Button>
          <Button variant={tab === "returned" ? "default" : "outline"} size="sm" onClick={() => setTab("returned")}>Returned ({returnedIssues.length})</Button>
        </div>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Book</TableHead>
                  <TableHead>Member</TableHead>
                  <TableHead>Issued</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  {tab === "active" && <TableHead className="w-[140px]">Action</TableHead>}
                  {tab === "returned" && <TableHead>Returned</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {displayedIssues.map((issue, i) => (
                  <TableRow key={issue.id} className={i % 2 === 0 ? "bg-card" : "bg-muted/30"}>
                    <TableCell>
                      <div>
                        <p className="font-medium text-sm">{issue.books?.title}</p>
                        <p className="text-xs text-muted-foreground font-mono">{issue.books?.accession_number}</p>
                      </div>
                    </TableCell>
                    <TableCell>{issue.member?.full_name}</TableCell>
                    <TableCell>{issue.issued_date}</TableCell>
                    <TableCell>{issue.due_date}</TableCell>
                    <TableCell>
                      <Badge variant={issue.status === "active" ? "issued" : issue.status === "overdue" ? "overdue" : "available"}>
                        {issue.status.charAt(0).toUpperCase() + issue.status.slice(1)}
                      </Badge>
                    </TableCell>
                    {tab === "active" && (
                      <TableCell>
                        <Button size="sm" variant="outline" onClick={() => handleReturn(issue)}>Mark as Returned</Button>
                      </TableCell>
                    )}
                    {tab === "returned" && <TableCell>{issue.returned_date}</TableCell>}
                  </TableRow>
                ))}
                {displayedIssues.length === 0 && (
                  <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No {tab} issues</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Circulation;
