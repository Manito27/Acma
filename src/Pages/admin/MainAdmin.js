import React, { useState } from 'react';
import logo from '../../assets/img/Logotipo.png';
import { Avatar, Button, Drawer, Layout, Menu } from 'antd';
import {
  HomeOutlined,
  LogoutOutlined,
  MenuOutlined,
  SolutionOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Ahome from './Ahome';
import Inscri from './Inscri';
import Consultas from './Consultas';
import Membros from './Membros';
import { clearAuthSession, getCurrentUser } from '../../services/api';

const { Content, Header } = Layout;

const adminMenuItems = [
  { key: 'inicio', icon: <HomeOutlined />, label: 'Início' },
  { key: 'utentes', icon: <UserOutlined />, label: 'Utentes' },
  { key: 'certificados', icon: <SolutionOutlined />, label: 'Certificados' },
  { key: 'membros', icon: <TeamOutlined />, label: 'Membros' },
];

const MainAdmin = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const user = getCurrentUser();
  const displayName = [user.nome, user.apelido].filter(Boolean).join(' ') || user.username || user.email || 'Administrador';
  const currentPath = pathname.toLowerCase();
  const selectedKey = currentPath.includes('/utentes') || currentPath.includes('/inscricoes')
    ? 'utentes'
    : currentPath.includes('/certificados') || currentPath.includes('/pedidos')
      ? 'certificados'
      : currentPath.includes('/membros')
        ? 'membros'
        : 'inicio';

  const onMenuClick = ({ key }) => {
    setDrawerOpen(false);
    const routeByKey = {
      inicio: '/admin',
      utentes: '/admin/utentes',
      certificados: '/admin/certificados',
      membros: '/admin/membros',
    };
    navigate(routeByKey[key]);
  };

  const endSession = () => {
    clearAuthSession();
    navigate('/login');
  };

  const menu = (mode) => (
    <Menu mode={mode} selectedKeys={[selectedKey]} items={adminMenuItems} onClick={onMenuClick} />
  );

  return (
    <Layout className="admin-layout">
      <Header className="site-header workspace-site-header">
        <div className="header-inner workspace-header-inner">
          <Link to="/admin" className="brand workspace-brand" aria-label="ACMA, painel administrativo">
            <img className="brand-logo brand-logo--header" src={logo} alt="ACMA LDA" />
            <span className="brand-copy">
              <strong>Consultoria &amp; Formação</strong>
              <small>Painel administrativo</small>
            </span>
          </Link>
          <nav className="desktop-nav workspace-desktop-nav" aria-label="Navegação administrativa">
            {menu('horizontal')}
          </nav>
          <div className="header-actions workspace-header-actions">
            <span className="workspace-user">
              <Avatar icon={<UserOutlined />} />
              <span className="workspace-account-name">{displayName}</span>
            </span>
            <Button type="primary" className="header-login workspace-logout" icon={<LogoutOutlined />} onClick={endSession}>
              Sair
            </Button>
            <Button
              className="mobile-menu-trigger workspace-menu-trigger"
              aria-label="Abrir menu de administração"
              icon={<MenuOutlined />}
              onClick={() => setDrawerOpen(true)}
            />
          </div>
        </div>
      </Header>

      <Layout className="admin-workspace">
        <Content className="admin-content">
          <Routes>
            <Route index element={<Ahome />} />
            <Route path="utentes" element={<Inscri />} />
            <Route path="inscricoes" element={<Inscri />} />
            <Route path="certificados" element={<Consultas />} />
            <Route path="pedidos" element={<Consultas />} />
            <Route path="membros" element={<Membros />} />
            <Route path="*" element={<Ahome />} />
          </Routes>
        </Content>
      </Layout>

      <Drawer
        className="admin-nav-drawer"
        title={<span className="drawer-brand">ACMA <small>Painel administrativo</small></span>}
        placement="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        width={300}
      >
        {menu('vertical')}
      </Drawer>
    </Layout>
  );
};

export default MainAdmin;
