import { AppShell, Drawer, NavLink, Burger, Title } from '@mantine/core';
import { useDisclosure, useWindowScroll } from '@mantine/hooks';
import { PAGES } from '../data/pages';
import './NavigationShell.css';

export function NavigationShell({ activePage, pageSections = [], onSelectPage, children }) {
  const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] = useDisclosure(false);
  const [scroll] = useWindowScroll();

  const isScrolled = scroll.y > 40;
  const headerHeight = isScrolled ? 50 : 72;
  const currentPage = PAGES.find((p) => p.id === activePage) || PAGES;

  const handleNavClick = (pageId, sectionId = null) => {
    onSelectPage(pageId, sectionId);
    closeDrawer();
  };

  return (
    <AppShell header={{ height: headerHeight }} padding="lg">
      <AppShell.Header className={`app-header ${isScrolled ? 'app-header--scrolled' : ''}`}>
        <div className="app-header__inner">
          <div className="app-header__left">
            <Burger opened={drawerOpened} onClick={toggleDrawer} size="sm" aria-label="Open navigation" />
            <Title order={isScrolled ? 5 : 3} className="app-header__title">
              Developmental Psychology Autobiography
            </Title>
          </div>

          <p className="app-header__current-page">{currentPage.title}</p>

          <div />
        </div>
      </AppShell.Header>

      <Drawer opened={drawerOpened} onClose={closeDrawer} title="Navigation" size="xs" padding="md">
        {PAGES.map((page) => {
          const isActive = page.id === activePage;
          const hasSubsections = isActive && pageSections.length > 0;

          return (
            <NavLink
              key={page.id}
              href={`?page=${page.id}`}
              active={isActive}
              opened={hasSubsections}
              label={page.title}
              leftSection={<span className="drawer-nav-badge">{page.badge}</span>}
              className="drawer-nav-link"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(page.id);
              }}
            >
              {hasSubsections &&
                pageSections.map((section) => (
                  <NavLink
                    key={section.id}
                    href={`?page=${page.id}&section=${section.id}`}
                    label={section.title}
                    className="drawer-sub-link"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleNavClick(page.id, section.id);
                    }}
                  />
                ))}
            </NavLink>
          );
        })}
      </Drawer>

      <AppShell.Main>
        <div className="app-main-container">{children}</div>
      </AppShell.Main>
    </AppShell>
  );
}
