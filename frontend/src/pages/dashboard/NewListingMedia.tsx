import DashboardShell from "../../components/layout/DashboardShell";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { agentSidebar } from "../../data/dashboardNav";
import { agentNav } from "../../data/topNav";

const NewListingMedia = () => (
  <DashboardShell sidebarItems={agentSidebar} navItems={agentNav} actionLabel="actions.newListing" actionHref="/new-listing-media">
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Upload Media & VR</h2>
      <p className="text-sm text-muted">
        Drag and drop high-resolution images and 3D/VR assets to showcase the property.
      </p>
      <Card className="p-6">
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-10">
          <p className="text-sm font-semibold">Drag and drop images here</p>
          <p className="text-xs text-muted">Or browse files</p>
          <Button variant="secondary">Upload Images</Button>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="h-32 rounded-lg bg-cover bg-center"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80)"
              }}
            />
          ))}
        </div>
      </Card>
      <Card className="p-6">
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border py-10">
          <p className="text-sm font-semibold">Drag and drop 3D/VR assets here</p>
          <p className="text-xs text-muted">Or browse files</p>
          <Button variant="secondary">Upload 3D/VR Assets</Button>
        </div>
      </Card>
      <div className="flex gap-4">
        <Button variant="secondary">Back</Button>
        <Button>Continue</Button>
      </div>
    </div>
  </DashboardShell>
);

export default NewListingMedia;
