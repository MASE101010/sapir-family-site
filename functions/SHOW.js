export const onRequest = ({ request }) => Response.redirect(new URL("/show/", request.url).toString(), 301);
