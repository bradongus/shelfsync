import { useState, useEffect } from "react";
import { Search, Plus, Edit, Trash2, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { AppLayout } from "@/components/AppLayout";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";

type BookStatus = "available" | "issued" | "overdue" | "reserved";

const statusVariant = (status: BookStatus) => {
  switch (status) {
    case "available": return "available" as const;
    case "issued": return "issued" as const;
    case "overdue": return "overdue" as const;
    case "reserved": return "issued" as const;
  }
};

const Catalog = () => {
  const { user, role } = useAuth();
  const isStaff = role === "admin" || role === "librarian";
  const isMember = role === "member";
  const [books, setBooks] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<any | null>(null);
  const [form, setForm] = useState({ accession_number: "", title: "", author: "", isbn: "", category: "" });
  const [reserveDialogOpen, setReserveDialogOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<any | null>(null);
  const [isReserving, setIsReserving] = useState(false);

  const fetchBooks = async () => {
    const { data } = await supabase.from("books").select("*").order("created_at", { ascending: false });
    setBooks(data || []);
  };

  useEffect(() => { fetchBooks(); }, []);

  const filtered = books.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.author.toLowerCase().includes(search.toLowerCase()) ||
    b.accession_number.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => {
    setEditingBook(null);
    setForm({ accession_number: "", title: "", author: "", isbn: "", category: "" });
    setDialogOpen(true);
  };

  const openReserve = (book: any) => {
    setSelectedBook(book);
    setReserveDialogOpen(true);
  };

  const handleReserve = async () => {
    if (!selectedBook || !user?.id) return;
    setIsReserving(true);

    // First, update the book status to reserved
    const { error: updateError } = await supabase.from("books").update({ status: "reserved" }).eq("id", selectedBook.id);

    if (updateError) {
      setIsReserving(false);
      console.error("Failed to update book status:", updateError);
      toast.error("Failed to update book status: " + updateError.message);
      return;
    }

    // Then create the reservation
    const { error: reserveError } = await supabase.from("reservations").insert({
      book_id: selectedBook.id,
      member_id: user.id,
      status: "pending",
    });

    if (reserveError) {
      setIsReserving(false);
      if (reserveError.code === "23505") {
        toast.error("A pending reservation already exists for this book.");
        // Even if reservation exists, book is now marked as reserved
        await fetchBooks();
      } else {
        console.error("Failed to create reservation:", reserveError);
        toast.error("Failed to create reservation: " + reserveError.message);
      }
      return;
    }

    await fetchBooks();
    setIsReserving(false);
    toast.success("Reservation created");
    setReserveDialogOpen(false);
  };

  const openEdit = (book: any) => {
    setEditingBook(book);
    setForm({ accession_number: book.accession_number, title: book.title, author: book.author, isbn: book.isbn, category: book.category });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.title || !form.accession_number) {
      toast.error("Title and Accession Number are required");
      return;
    }
    if (editingBook) {
      const { error } = await supabase.from("books").update(form).eq("id", editingBook.id);
      if (error) { toast.error(error.message); return; }
      toast.success("Book updated");
    } else {
      const { error } = await supabase.from("books").insert({ ...form, status: "available" });
      if (error) { toast.error(error.message); return; }
      toast.success("Book added");
    }
    setDialogOpen(false);
    fetchBooks();
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("books").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Book removed");
    fetchBooks();
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Book Catalog</h1>
            <p className="text-sm text-muted-foreground mt-1">{books.length} books in collection</p>
          </div>
          {isStaff && (
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={openAdd}><Plus className="h-4 w-4 mr-2" />Add Book</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>{editingBook ? "Edit Book" : "Add New Book"}</DialogTitle></DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Accession Number</Label>
                      <Input value={form.accession_number} onChange={e => setForm({ ...form, accession_number: e.target.value })} placeholder="e.g. BIO-003" />
                    </div>
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <Input value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} placeholder="e.g. Biology" />
                    </div>
                  </div>
                  <div className="space-y-2"><Label>Title</Label><Input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Book title" /></div>
                  <div className="space-y-2"><Label>Author</Label><Input value={form.author} onChange={e => setForm({ ...form, author: e.target.value })} placeholder="Author name" /></div>
                  <div className="space-y-2"><Label>ISBN</Label><Input value={form.isbn} onChange={e => setForm({ ...form, isbn: e.target.value })} placeholder="ISBN" /></div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button onClick={handleSave}>{editingBook ? "Save Changes" : "Add Book"}</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          )}
        </div>

        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by title, author, or accession number..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
        </div>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[120px]">Accession #</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Author</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[140px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((book, i) => (
                  <TableRow key={book.id} className={i % 2 === 0 ? "bg-card" : "bg-muted/30"}>
                    <TableCell className="font-mono text-sm">{book.accession_number}</TableCell>
                    <TableCell className="font-medium">{book.title}</TableCell>
                    <TableCell>{book.author}</TableCell>
                    <TableCell>{book.category}</TableCell>
                    <TableCell>
                      <Badge variant={statusVariant(book.status)}>{book.status.charAt(0).toUpperCase() + book.status.slice(1)}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {isMember && book.status === "available" && (
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openReserve(book)} title="Reserve book">
                            <BookOpen className="h-3.5 w-3.5" />
                          </Button>
                        )}
                        {isStaff && (
                          <>
                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(book)}><Edit className="h-3.5 w-3.5" /></Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDelete(book.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {filtered.length === 0 && (
                  <TableRow><TableCell colSpan={isStaff ? 6 : 5} className="text-center py-8 text-muted-foreground">No books found</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Dialog open={reserveDialogOpen} onOpenChange={setReserveDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reserve Book</DialogTitle>
            </DialogHeader>
            <div className="py-4">
              <p className="text-sm text-muted-foreground mb-2">Are you sure you want to reserve:</p>
              <p className="font-medium">{selectedBook?.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{selectedBook?.author}</p>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setReserveDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleReserve} disabled={isReserving}>
                {isReserving ? "Reserving..." : "Confirm Reservation"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
};

export default Catalog;
