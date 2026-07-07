// tslint:disable:interface-name -- names must match the interfaces being augmented
import * as React from 'react';

/**
 * @superdesk/primereact is typed against React 16 where `children` was implicit
 * in class component props. React 18 typings require an explicit declaration,
 * so augment the props of components that we pass children to.
 */

declare module '@superdesk/primereact/components/dialog/Dialog' {
    interface DialogProps {
        children?: React.ReactNode;
    }
}

declare module '@superdesk/primereact/components/overlaypanel/OverlayPanel' {
    interface OverlayPanelProps {
        children?: React.ReactNode;
    }
}
