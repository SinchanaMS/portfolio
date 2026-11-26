import { ReactNode } from 'react';
import { Header } from './Header';
import { ScrollManager } from './ScrollManager';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className={styles.layout}>
      <ScrollManager />
      <Header />
      <main className={styles.main}>{children}</main>
    </div>
  );
}
