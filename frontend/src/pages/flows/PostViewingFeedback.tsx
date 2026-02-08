import AppShell from "../../components/layout/AppShell";
import Card from "../../components/ui/Card";
import Textarea from "../../components/ui/Textarea";
import Button from "../../components/ui/Button";

const PostViewingFeedback = () => (
  <AppShell>
    <section className="grid gap-8 lg:grid-cols-[2fr_1fr]">
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">Post-Viewing Feedback</h2>
        <p className="text-sm text-muted">123 Maplewood Drive, Anytown, USA · 4 beds · 3 baths</p>
        <Card className="p-6">
          <div className="flex items-center gap-6">
            <div>
              <p className="text-4xl font-semibold">0</p>
              <p className="text-xs text-muted">0 reviews</p>
            </div>
            <div className="flex-1 space-y-2">
              {[5, 4, 3, 2, 1].map((rating) => (
                <div key={rating} className="flex items-center gap-3 text-xs text-muted">
                  <span>{rating}</span>
                  <div className="h-2 flex-1 rounded-full bg-border/60" />
                  <span>0%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
        <Textarea placeholder="Share your thoughts on the property" />
        <Button className="w-40">Submit Feedback</Button>
      </div>
      <Card className="overflow-hidden">
        <div
          className="h-64 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1200&q=80)"
          }}
        />
      </Card>
    </section>
  </AppShell>
);

export default PostViewingFeedback;
