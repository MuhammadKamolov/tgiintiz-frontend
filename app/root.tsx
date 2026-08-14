import type { FC, PropsWithChildren } from 'react';
import type { Route } from './+types/root';

import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter-tight/800.css';
import '@fontsource/jetbrains-mono/500.css';

import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router';

import './app.css';

export const links: Route.LinksFunction = () => [];

export const Layout: FC<PropsWithChildren> = ({ children }) => {
    return (
        <html lang="en">
            <head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <Meta />
                <Links />
            </head>
            <body>
                {children}
                <ScrollRestoration />
                <Scripts />
            </body>
        </html>
    );
};

const App = () => {
    return <Outlet />;
};

export default App;
