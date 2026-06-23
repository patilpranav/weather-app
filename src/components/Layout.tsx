// import type { PropsWithChildren } from 'react'
import { ThemeProvider } from "@/components/theme-provider";
import Header from './header';
import { Outlet } from 'react-router';

const Layout = () => {
  return (
     <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <div className="bg-linear-to-br from-background to-muted">
        <Header />
        <main className="container min-h-screen mx-auto px-4 py-8">
           
            <Outlet />
        </main>
        <footer className="border-t backdrop-blur py-12 supports-backdrop-filter:bg-background/60">
            <div className="container mx-auto px-4 py-4 text-center text-gray-400">
                <p>Made with ❤️ by Pranav</p>
            </div>
        </footer>
    </div>
    </ThemeProvider>
    
  )
}

export default Layout;