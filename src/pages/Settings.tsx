import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { AppLayout } from "@/components/AppLayout";
import { useState } from "react";
import { toast } from "sonner";

const Settings = () => {
  const [borrowingPeriod, setBorrowingPeriod] = useState("14");
  const [maxBooks, setMaxBooks] = useState("5");

  const handleSave = () => {
    toast.success("Settings saved");
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">System-wide configuration (Admin only)</p>
        </div>

        <div className="max-w-lg space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Borrowing Rules</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Default Borrowing Period (days)</Label>
                <Input type="number" value={borrowingPeriod} onChange={e => setBorrowingPeriod(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Maximum Books Per Member</Label>
                <Input type="number" value={maxBooks} onChange={e => setMaxBooks(e.target.value)} />
              </div>
            </CardContent>
          </Card>

          <Button onClick={handleSave}>Save Settings</Button>
        </div>
      </div>
    </AppLayout>
  );
};

export default Settings;
