import { ENDPOINTS } from "../endpoints/endpoints.js";

export function getBid(
  payload,
  success = () => {},
  fail = () => {},
  done = () => {}
) {
  return fetch(ENDPOINTS.BIDDING, {
    method: "POST",
    body: payload,
  })
    .then((res) => res.json())
    .then(success)
    .catch(fail)
    .finally(done);
}
