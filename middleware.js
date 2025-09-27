import routes from './routes.json';

const routeMap = new Map();
routes.forEach((route) => {
  routeMap.set(route.toLowerCase(), route);
});

export default function middleware(request) {
  const url = new URL(request.url);
  const { pathname } = url;
  const correctPath = routeMap.get(pathname.toLowerCase());

  if (correctPath && correctPath !== pathname) {
    url.pathname = correctPath;
    
    return new Response(null, {
      status: 308,
      headers: {
        'Location': url.toString(),
      },
    });
  }
  
}