import "@/styles/bootstrap-sketchy.css";
import "@/styles/global.css";

const RootLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <html lang="en">
      <head>
        <title>Fangman</title>
        {/* Bootstrap Icons CDN */}
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.2/font/bootstrap-icons.min.css"></link>
      </head>
      <body>{children}</body>
    </html>
  );
}

export default RootLayout;
