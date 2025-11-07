import { ENDPOINTS } from "../../../endpoints/endpoints.js";

export function getArtists(
  success = () => {},
  fail = () => {},
  done = () => {}
) {
  return fetch(ENDPOINTS.USERS)
    .then((res) => res.json)
    .then(success)
    .catch(fail)
    .finally(done);
}
