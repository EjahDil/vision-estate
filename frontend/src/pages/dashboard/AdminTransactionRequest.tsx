import { useMemo, useState } from "react";
import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Select from "../../components/ui/Select";
import { adminSidebar } from "../../data/dashboardNav";
import { adminNav } from "../../data/topNav";
import { getTransactionRequests } from "../../api/transactions";
import { useApi } from "../../hooks/useApi";

interface TransactionRequest {
  id: string;
  type: "purchase" | "rental";
  listing_id: string;
  payment_method: string;
  offer_price_FCFA?: number;
  rental_duration_months?: number;
  message_to_agent?: string;
  status: string;
  created_at?: string;
}

const AdminTransactionRequests = () => {
  const [filterType, setFilterType] = useState<"purchase" | "rental" | "all">("all");
  const [filterStatus, setFilterStatus] = useState<string | undefined>(undefined);

  const { data, isLoading, error, reload } = useApi<TransactionRequest[]>(
  () =>
    getTransactionRequests({
      type: filterType === "all" ? undefined : filterType,
      status: filterStatus,
    }),
  [filterType, filterStatus]
);


  const requests = useMemo(() => data ?? [], [data]);

  return (
    <DashboardShell sidebarItems={adminSidebar} navItems={adminNav} actionLabel="nav.Purchase Request" actionHref="/purchase-verification">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Transaction Requests</h2>
          <div className="flex gap-4">
            <Select
              value={filterType}
              onChange={(e) =>
                setFilterType(e.target.value as "purchase" | "rental" | "all")
              }
            >
              <option value="all">All Types</option>
              <option value="purchase">Purchase</option>
              <option value="rental">Rental</option>
            </Select>

            <Select
              value={filterStatus ?? ""}
              onChange={(e) =>
                setFilterStatus(e.target.value || undefined)
              }
            >
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </Select>

                <Button variant="outline" onClick={reload}>
                    Refresh
                </Button>
          </div>
        </div>

        {error && <p className="text-xs text-rose-500">{error}</p>}
        {isLoading && <p className="text-sm text-muted">Loading requests...</p>}

        <Card className="overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface">
              <tr className="text-muted">
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Listing ID</th>
                <th className="px-4 py-3">Payment Method</th>
                <th className="px-4 py-3">Price / Duration</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Created</th>
              </tr>
            </thead>
            <tbody>
              {requests.length > 0 ? (
                requests.map((req) => (
                  <tr key={req.id} className="border-t border-border/70">
                    <td className="px-4 py-4 font-semibold">{req.type}</td>
                    <td className="px-4 py-4">{req.listing_id}</td>
                    <td className="px-4 py-4">{req.payment_method}</td>
                    <td className="px-4 py-4">
                      {req.type === "purchase"
                        ? req.offer_price_FCFA ?? "-"
                        : `${req.rental_duration_months ?? "-"} months`}
                    </td>
                    <td className="px-4 py-4">{req.status}</td>
                    <td className="px-4 py-4">{req.created_at?.slice(0, 10) ?? "-"}</td>
                  </tr>
                ))
              ) : (
                !isLoading && (
                  <tr>
                    <td className="px-4 py-8 text-sm text-muted" colSpan={6}>
                      No transaction requests found.
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </Card>
      </div>
    </DashboardShell>
  );
};

export default AdminTransactionRequests;
