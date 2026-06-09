import type { Icon } from '@phosphor-icons/react';
import type { ReactNode } from 'react';
import { cn } from '../lib/utils.ts';

type CardProps = {
    color?: string;
    title: string;
    value: ReactNode | null;
    Icon: Icon;
};

function StatsCard({ title, value, color, Icon }: CardProps) {
    return (
        <div
            className={cn(
                `statistics__card`,
            )}
            style={{ backgroundColor: `${color}26`, borderColor: `${color}5D` }}
            onMouseOver={(e) => color ? (e.currentTarget.style.boxShadow = `0 8px 15px ${color}26`) : (e.currentTarget.style.boxShadow = `0 8px 15px #FFFFFF9D`)}
            onMouseOut={(e) => e.currentTarget.style.boxShadow = `none`}
        >
            <div className="statistics__card-title">{title}</div>
            <div className="statistics__card-value"><span
                {...(typeof value === 'string' && { title: value })}
                style={{ color: `${color}9D` }}
            >
                        {value ?? 'none'}
                    </span></div>
            <div className="statistics__card-image"><Icon
                size={32}
                weight="fill"
                color={color}
            />
            </div>
        </div>
    );
}

export { StatsCard };
