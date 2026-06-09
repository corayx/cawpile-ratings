import * as React from 'react';
import { cn } from '../../lib/utils.ts';

function Alert({ className, ...props }: React.ComponentProps<'div'>) {
    return <div data-slot="alert" role="alert" className={cn('alert', className)} {...props} />;
}
function AlertTitle({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div data-slot="alert-title" className={cn('alert__title', className)} {...props} />
    );
}
function AlertDescription({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="alert-description"
            className={cn('alert__description', className)}
            {...props}
        />
    );
}
export { Alert, AlertDescription, AlertTitle };
