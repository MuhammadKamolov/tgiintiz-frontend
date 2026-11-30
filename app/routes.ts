import { index, layout, route, type RouteConfig } from '@react-router/dev/routes';
import { PagePaths } from './constants/navigation';

export default [
  layout('./routes/layout.tsx', [
    index('./routes/home.page.tsx'),
    route(PagePaths.Services, './routes/service.page.tsx'),
    route(PagePaths.ServiceDetail, './routes/service-detail.page.tsx'),
    route(PagePaths.Projects, './routes/project.page.tsx'),
    route(PagePaths.ProjectDetail, './routes/project-detail.page.tsx'),
    route(PagePaths.About, './routes/about.page.tsx'),
    route(PagePaths.Contacts, './routes/contact.page.tsx'),
    route(PagePaths.Vacancies, './routes/vacancy.page.tsx'),
    route(PagePaths.Cabinet, './routes/cabinet.page.tsx'),
  ]),
] satisfies RouteConfig;