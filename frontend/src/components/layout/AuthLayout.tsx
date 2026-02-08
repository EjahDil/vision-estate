interface AuthLayoutProps {
  children: React.ReactNode;
  imageUrl: string;
  heading: string;
  subtitle?: string;
}

const AuthLayout = ({ children, imageUrl, heading, subtitle }: AuthLayoutProps) => (
  <div className="min-h-screen bg-bg text-ink">
    <div className="mx-auto grid min-h-screen max-w-6xl grid-cols-1 gap-8 px-6 py-12 lg:grid-cols-2">
      <div className="flex flex-col justify-center">
        <img src={imageUrl} alt="Property" className="rounded-2xl object-cover shadow-lift" />
      </div>
      <div className="flex flex-col justify-center">
        <h1 className="text-3xl font-semibold">{heading}</h1>
        {subtitle && <p className="mt-2 text-sm text-muted">{subtitle}</p>}
        <div className="mt-8 space-y-5">{children}</div>
      </div>
    </div>
  </div>
);

export default AuthLayout;
