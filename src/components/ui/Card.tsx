import React from 'react';
import { cn } from '../../lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    hover?: boolean;
}

export const Card = ({ className, hover = false, children, ...props }: CardProps) => {
    return (
        <div
            className={cn(
                'bg-white rounded-lg shadow-md p-6 border border-slate-100',
                hover && 'transition-transform hover:-translate-y-1 hover:shadow-lg',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};
