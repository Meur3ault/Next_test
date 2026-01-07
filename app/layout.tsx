import '@/app/ui/global.css';
// 但因为 React 规定只能传一个 props 对象，所以我们不得不给这个唯一的对象写上 { } 类型的说明。
import { inter } from '@/app/ui/fonts';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
      {/* <body>{children}</body> */}
    </html>
  );
}
