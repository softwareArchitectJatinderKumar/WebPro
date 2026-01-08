async function getRemoteLayout() {
  const res = await fetch('https://your-php-server.com/get-layout.php', {
    cache: 'no-store' // Set to 'force-cache' if header rarely changes
  });
  return res.json();
}

export default async function RootLayout({ children }) {
  const layoutData = await getRemoteLayout();

  return (
    <html lang="en">
      <body>
        <div dangerouslySetInnerHTML={{ __html: layoutData.header }} />
        
        <main>{children}</main>
        <div dangerouslySetInnerHTML={{ __html: layoutData.footer }} />
      </body>
    </html>
  );
}