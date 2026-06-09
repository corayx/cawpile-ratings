import * as React from 'react';

function TypographyH1({ className, ...props }: React.ComponentProps<'h1'>) {
    return (
        <header className="header">
            <h1 className={className} {...props}/>
        </header>
    );
}

function TypographyH2({ className, ...props }: React.ComponentProps<'h2'>) {
    return (
        <header className="header">
            <h2 className={className} {...props}/>
        </header>
    );
}

export { TypographyH1, TypographyH2 };
