import { useAppDispatch } from '@/shared/hooks/reduxHooks';
import styles from './Layout.module.css';
import { Footer } from '@/widgets/Footer';
import { Navbar } from '@/widgets/Navbar';
import { Sidebar } from '@/widgets/Sidebar';
import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { refreshAccessToken } from '@/entities/user';
import { getAllTopics } from '@/entities/topic';
import { getAllGames, getGame } from '@/entities/game/api/gameThunks';
import { useTheme } from '@/app/providers/ThemeProvider';
import classNames from 'classnames';

const Layout: React.FC = () => {
  const dispatch = useAppDispatch();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const fetchData = async () => {
      try {
        await dispatch(refreshAccessToken()).unwrap();
        await dispatch(getAllTopics()).unwrap();
        await dispatch(getAllGames()).unwrap();
        await dispatch(getGame()).unwrap();
      } catch (error) {
        console.error('Ошибка при загрузке данных:', error);
      }
    };

    fetchData();
  }, [dispatch]);

  return (
    <>
      <Navbar />
      <Sidebar />
      <main className={classNames(styles.root, theme)}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Layout;
