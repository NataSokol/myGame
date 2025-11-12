import React from 'react';
import classNames from 'classnames';
import styles from './Sidebar.module.css';
import { useTheme } from '@/app/providers/ThemeProvider';
import { Button, Switch } from 'antd';

export const Sidebar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const { theme, toggleTheme } = useTheme();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={classNames(styles.container, theme)}>
      <Button onClick={toggleSidebar} className={styles.sidebarButton}>
        {isOpen ? 'Close Sidebar' : 'Open Sidebar'}
      </Button>
      <div
        className={classNames(styles.sidebar, { [styles.open]: isOpen }, theme)}
      >
        <Switch
          checked={theme === 'dark'}
          onChange={toggleTheme}
          checkedChildren='Dark'
          unCheckedChildren='Light'
          className={styles.switcher}
        />
      </div>
    </div>
  );
};

export default Sidebar;
