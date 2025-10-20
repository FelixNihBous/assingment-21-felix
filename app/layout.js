import { GlobalProvider } from './GlobalContext';
import './globals.css'; 

export const metadata = {
  title: 'Assignment 21 - Context API',
  description: 'Multi-context state management.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <GlobalProvider>
            {children}
        </GlobalProvider>
      </body>
    </html>
  );
}