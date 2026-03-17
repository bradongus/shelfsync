import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AppLayout } from "@/components/AppLayout";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";

const Reservations = () => {
  const { user, role } = useAuth();
  const [reservations, setReservations] = useState<any[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [books, setBooks] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [form, setForm] = useState({ book_id: "", member_id: "" });
  const [isCreating, setIsCreating] = useState(false);

  const fetchReservations = async () => {
    let query: any = supabase
      .from("reservations")
      .select("*, books(title), member:profiles!reservations_member_id_fkey(full_name), fulfilled_by:profiles!reservations_fulfilled_by_fkey(full_name)")
      .order("created_at", { ascending: false });

    if (role === "member" && user?.id) {
      query = query.eq("member_id", user.id);
    }

    const { data } = await query;
    setReservations(data || []);
  };

  useEffect(() => { fetchReservations(); }, []);

  const fetchBooks = async () => {
    const { data } = await supabase.from("books").select("id, title, author").eq("status", "available");
    setBooks(data || []);
  };

  const fetchMembers = async () => {
    const { data } = await supabase.from("profiles").select("id, full_name");
    setMembers(data || []);
  };

  const openCreateDialog = () => {
    setForm({ book_id: "", member_id: "" });
    fetchBooks();
    fetchMembers();
    setDialogOpen(true);
  };

  const handleCreate = async () => {
    if (!form.book_id || !form.member_id) {
      toast.error("Please select a book and member");
      return;
    }
    setIsCreating(true);
    const { error: reservationError } = await supabase.from("reservations").insert({
      book_id: form.book_id,
      member_id: form.member_id,
      status: "pending",
    });
    
    if (reservationError) {
      setIsCreating(false);
      if (reservationError.code === "23505") {
        toast.error("A pending reservation already exists for this book.");
      } else {
        toast.error(reservationError.message);
      }
      return;
    }

    const { error: bookError } = await supabase
      .from("books")
      .update({ status: "reserved" })
      .eq("id", form.book_id);

    setIsCreating(false);

    if (bookError) {
      toast.error("Reservation created but failed to update book status");
      return;
    }

    toast.success("Reservation created");
    setDialogOpen(false);
    fetchReservations();
  };

  const handleCancel = async (id: string) => {
    const reservation = reservations.find(r => r.id === id);
    if (!reservation) {
      toast.error("Reservation not found");
      return;
    }

    const { error: cancelError } = await supabase.from("reservations").update({ status: "cancelled" }).eq("id", id);
    
    if (cancelError) {
      toast.error(cancelError.message);
      return;
    }

    const { error: bookError } = await supabase
      .from("books")
      .update({ status: "available" })
      .eq("id", reservation.book_id);

    if (bookError) {
      toast.error("Reservation cancelled but failed to update book status");
      return;
    }

    toast.success("Reservation cancelled");
    fetchReservations();
  };

  const handleFulfill = async (id: string) => {
    if (!user?.id) {
      toast.error("Unable to fulfill reservation: no user");
      return;
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);
    const formattedDueDate = dueDate.toISOString().split("T")[0];

    const reservation = reservations.find(r => r.id === id);
    if (!reservation) {
      toast.error("Reservation not found");
      return;
    }

    const { error: reservationError } = await supabase
      .from("reservations")
      .update({ status: "fulfilled", due_date: formattedDueDate, fulfilled_by: user.id })
      .eq("id", id);

    if (reservationError) {
      toast.error(reservationError.message);
      return;
    }

    const { error: bookError } = await supabase
      .from("books")
      .update({ status: "issued" })
      .eq("id", reservation.book_id);

    if (bookError) {
      toast.error("Reservation fulfilled but failed to update book status");
      return;
    }

    toast.success("Reservation fulfilled");
    fetchReservations();
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Reservations</h1>
            <p className="text-sm text-muted-foreground mt-1">Book reservation requests from members</p>
          </div>
          {role === "admin" || role === "librarian" ? (
            <Button onClick={openCreateDialog}><Plus className="h-4 w-4 mr-2" />Create Reservation</Button>
          ) : null}
        </div>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Book</TableHead>
                  <TableHead>Member</TableHead>
                  <TableHead>Requested</TableHead>
                  <TableHead>Due</TableHead>
                  <TableHead>Fulfilled by</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[180px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reservations.map((r, i) => (
                  <TableRow key={r.id} className={i % 2 === 0 ? "bg-card" : "bg-muted/30"}>
                    <TableCell className="font-medium">{r.books?.title}</TableCell>
                    <TableCell>{r.member?.full_name}</TableCell>
                    <TableCell>{r.requested_date}</TableCell>
                    <TableCell>{r.due_date ?? "—"}</TableCell>
                    <TableCell>{r.fulfilled_by?.full_name ?? "—"}</TableCell>
                    <TableCell>
                      <Badge variant={r.status === "pending" ? "default" : r.status === "fulfilled" ? "available" : "secondary"}>
                        {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {r.status === "pending" && (
                        <div className="flex gap-1">
                          {(role === "admin" || role === "librarian") && (
                            <Button size="sm" onClick={() => handleFulfill(r.id)}>Fulfill</Button>
                          )}
                          <Button size="sm" variant="outline" onClick={() => handleCancel(r.id)}>Cancel</Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
                {reservations.length === 0 && (
                  <TableRow><TableCell colSpan={7} className="text-center py-8 text-muted-foreground">No reservations</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <DialogHeader><DialogTitle>Create Reservation</DialogTitle></DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Book</Label>
                <Select value={form.book_id} onValueChange={(v) => setForm({ ...form, book_id: v })}>
                  <SelectTrigger><SelectValue placeholder="Select a book" /></SelectTrigger>
                  <SelectContent>
                    {books.map((book) => (
                      <SelectItem key={book.id} value={book.id}>{book.title} by {book.author}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Member</Label>
                <Select value={form.member_id} onValueChange={(v) => setForm({ ...form, member_id: v })}>
                  <SelectTrigger><SelectValue placeholder="Select a member" /></SelectTrigger>
                  <SelectContent>
                    {members.map((member) => (
                      <SelectItem key={member.id} value={member.id}>{member.full_name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleCreate} disabled={isCreating}>
                {isCreating ? "Creating..." : "Create Reservation"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
};

export default Reservations;
