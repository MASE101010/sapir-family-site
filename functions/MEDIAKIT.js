export const onRequest = ({ request }) => Response.redirect(new URL("/mediakit/", request.url).toString(), 301);
