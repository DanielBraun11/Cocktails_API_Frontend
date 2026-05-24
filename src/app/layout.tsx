import NavigatorPages from "./components/NavigatorPage";

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body>
                <div className="MainContainer">
                    <h1>Cockatils App</h1>
                    <NavigatorPages/>
                    {children}
                </div>
            </body>
        </html>
    );
}