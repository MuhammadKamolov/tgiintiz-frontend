import type { CSSProperties } from 'react';

export type CommonProps<T  extends object = {}> = T & {
    className?: string;
    style?: CSSProperties;
};
