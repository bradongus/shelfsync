import { useEffect, useState } from "react";
import { BookOpen, Users, AlertTriangle, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AppLayout } from "@/components/AppLayout";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, PieChart, Pie, Cell } from "recharts";
import { supabase } from "@/integrations/supabase/client";

function StatCard({ title, value, subtitle, icon: Icon, trend }: {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ElementType;
  trend?: { value: string; positive: boolean };
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex items-center gap-1 mt-1">
          {trend && (
            <>
              {trend.positive ? (
                <ArrowUpRight className="h-3 w-3 text-status-available" />
              ) : (
                <ArrowDownRight className="h-3 w-3 text-status-issued" />
              )}
              <span className={`text-xs ${trend.positive ? 'text-status-available' : 'text-status-issued'}`}>
                {trend.value}
              </span>
            </>
          )}
          <span className="text-xs text-muted-foreground">{subtitle}</span>
        </div>
      </CardContent>
    </Card>
  );
}

const Dashboard = () => {
  const [books, setBooks] = useState<any[]>([]);
  const [issues, setIssues] = useState<any[]>([]);
  const [memberCount, setMemberCount] = useState(0);
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    const load = async () => {
      const [booksRes, issuesRes, profilesRes, logsRes] = await Promise.all([
        supabase.from("books").select("*"),
        supabase.from("issues").select("*, books(title, accession_number), member:profiles!issues_member_id_fkey(full_name)"),
        supabase.from("profiles").select("id", { count: "exact", head: true }),
        supabase.from("activity_logs").select("*").order("created_at", { ascending: false }).limit(5),
      ]);
      setBooks(booksRes.data || []);
      setIssues(issuesRes.data || []);
      setMemberCount(profilesRes.count || 0);
      setLogs(logsRes.data || []);
    };
    load();
  }, []);

  const totalBooks = books.length;
  const availableBooks = books.filter(b => b.status === "available").length;
  const activeLoans = issues.filter(i => i.status === "active").length;
  const overdueCount = issues.filter(i => i.status === "overdue").length;

  const overdueIssues = issues.filter(i => i.status === "overdue");

  // Popular books
  const bookIssueCounts = issues.reduce((acc: Record<string, number>, issue: any) => {
    const title = issue.books?.title || "Unknown";
    acc[title] = (acc[title] || 0) + 1;
    return acc;
  }, {});
  const popularBooksData = Object.entries(bookIssueCounts)
    .map(([name, count]) => ({ name: name.length > 18 ? name.slice(0, 18) + "…" : name, count }))
    .sort((a, b) => (b as any).count - (a as any).count)
    .slice(0, 5);

  const popularBooksConfig = { count: { label: "Times Borrowed", color: "hsl(var(--primary))" } };

  // Monthly trends
  const monthCounts = issues.reduce((acc: Record<string, number>, issue: any) => {
    const month = new Date(issue.issued_date).toLocaleString("default", { month: "short", year: "2-digit" });
    acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {});
  const monthlyData = Object.entries(monthCounts).map(([month, count]) => ({ month, count }));
  const monthlyConfig = { count: { label: "Books Issued", color: "hsl(var(--status-available))" } };

  // Category distribution
  const categoryCounts = books.reduce((acc: Record<string, number>, book: any) => {
    acc[book.category || "Uncategorized"] = (acc[book.category || "Uncategorized"] || 0) + 1;
    return acc;
  }, {});
  const categoryData = Object.entries(categoryCounts).map(([name, value]) => ({ name, value }));
  const PIE_COLORS = [
    "hsl(var(--primary))", "hsl(var(--status-available))", "hsl(var(--status-issued))",
    "hsl(var(--status-overdue))", "hsl(var(--accent))", "hsl(var(--muted-foreground))",
  ];
  const categoryConfig = Object.fromEntries(
    categoryData.map((d, i) => [d.name, { label: d.name, color: PIE_COLORS[i % PIE_COLORS.length] }])
  );

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1"></p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Books" value={totalBooks} subtitle="in catalog" icon={BookOpen} />
          <StatCard title="Available" value={availableBooks} subtitle={totalBooks ? `${Math.round((availableBooks / totalBooks) * 100)}% of stock` : "—"} icon={BookOpen} />
          <StatCard title="Active Loans" value={activeLoans} subtitle="currently issued" icon={TrendingUp} />
          <StatCard title="Overdue" value={overdueCount} subtitle={overdueCount > 0 ? "action needed" : "all clear"} icon={AlertTriangle} trend={overdueCount > 0 ? { value: `${overdueCount}`, positive: false } : undefined} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-1">
            <CardHeader><CardTitle className="text-base">Most Popular Books</CardTitle></CardHeader>
            <CardContent>
              {popularBooksData.length === 0 ? <p className="text-sm text-muted-foreground">No data yet</p> : (
                <ChartContainer config={popularBooksConfig} className="h-[220px] w-full">
                  <BarChart data={popularBooksData} layout="vertical" margin={{ left: 8, right: 16, top: 0, bottom: 0 }}>
                    <CartesianGrid horizontal={false} strokeDasharray="3 3" />
                    <XAxis type="number" allowDecimals={false} />
                    <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 11 }} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="count" fill="var(--color-count)" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ChartContainer>
              )}
            </CardContent>
          </Card>
          <Card className="lg:col-span-1">
            <CardHeader><CardTitle className="text-base">Borrowing Trends</CardTitle></CardHeader>
            <CardContent>
              {monthlyData.length === 0 ? <p className="text-sm text-muted-foreground">No data yet</p> : (
                <ChartContainer config={monthlyConfig} className="h-[220px] w-full">
                  <BarChart data={monthlyData} margin={{ left: 0, right: 8, top: 0, bottom: 0 }}>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis allowDecimals={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="count" fill="var(--color-count)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              )}
            </CardContent>
          </Card>
          <Card className="lg:col-span-1">
            <CardHeader><CardTitle className="text-base">Collection by Category</CardTitle></CardHeader>
            <CardContent>
              {categoryData.length === 0 ? <p className="text-sm text-muted-foreground">No data yet</p> : (
                <ChartContainer config={categoryConfig} className="h-[220px] w-full">
                  <PieChart>
                    <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
                    <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name }) => name}>
                      {categoryData.map((_, i) => (<Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />))}
                    </Pie>
                  </PieChart>
                </ChartContainer>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader><CardTitle className="text-base">Overdue Books</CardTitle></CardHeader>
            <CardContent>
              {overdueIssues.length === 0 ? (
                <p className="text-sm text-muted-foreground">No overdue books </p>
              ) : (
                <div className="space-y-3">
                  {overdueIssues.map((issue: any) => (
                    <div key={issue.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                      <div>
                        <p className="text-sm font-medium">{issue.books?.title}</p>
                        <p className="text-xs text-muted-foreground">{issue.books?.accession_number} · {issue.member?.full_name}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="overdue">Overdue</Badge>
                        <p className="text-xs text-muted-foreground mt-1">Due {issue.due_date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="text-base">Recent Activity</CardTitle></CardHeader>
            <CardContent>
              {logs.length === 0 ? <p className="text-sm text-muted-foreground">No activity yet</p> : (
                <div className="space-y-3">
                  {logs.map((log: any) => (
                    <div key={log.id} className="flex items-start gap-3 py-2 border-b border-border last:border-0">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{log.action}</p>
                        <p className="text-xs text-muted-foreground truncate">{log.details}</p>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {new Date(log.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
};

export default Dashboard;
