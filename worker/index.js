// Vorgeschalteter Worker: leitet regler-kaeltetechnik.de (ohne www) und
// unverschlüsseltes http dauerhaft auf https://www.regler-kaeltetechnik.de
// um (Pfad und Parameter bleiben erhalten). Alles andere liefert er
// unverändert aus den statischen Dateien in `out/`.
const CANONICAL_HOST = "www.regler-kaeltetechnik.de";

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isOurDomain =
      url.hostname === "regler-kaeltetechnik.de" || url.hostname === CANONICAL_HOST;
    if (isOurDomain && (url.hostname !== CANONICAL_HOST || url.protocol === "http:")) {
      url.hostname = CANONICAL_HOST;
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};

export default worker;
