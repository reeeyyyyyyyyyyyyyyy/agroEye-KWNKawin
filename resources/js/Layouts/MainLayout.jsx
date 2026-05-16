import Sidebar from '../Components/Sidebar';

export default function MainLayout({ children }) {
    return (
        <div className="min-h-screen bg-dark-900 text-slate-200 font-sans">
            <Sidebar />
            <main className="ml-72 min-h-screen">
                {children}
            </main>
        </div>
    );
}
