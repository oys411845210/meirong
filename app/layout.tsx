import './globals.css';

export const metadata = { title: '美容店预约', description: '在线预约与查询' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <div className="container">
          <nav className="navbar">
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px',
              marginRight: 'auto'
            }}>
              <span style={{ fontSize: '1.5rem' }}>💄</span>
              <span style={{ 
                fontWeight: '700', 
                color: '#667eea',
                fontSize: '1.1rem'
              }}>
                美丽时光美容院
              </span>
            </div>
            <a href="/">预约</a>
            <a href="/check">查询预约</a>
            <a href="/admin">后台</a>
          </nav>
          {children}
        </div>
      </body>
    </html>
  );
}
