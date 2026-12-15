import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "15s", target: 10 },
    { duration: "30s", target: 25 },
    { duration: "15s", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<1000"],
  },
};

const queries = [
  "page=1",
  "page=2",
  "page=5&category=Running",
  "page=3&gender=Men",
  "page=1&category=Lifestyle&gender=Women",
];

const params = {
  headers: {
    "x-load-test-secret": "local-k6-secret-2026",
  },
};

export default function productsLoadTest() {
  const q = queries[Math.floor(Math.random() * queries.length)];
  const res = http.get(`http://localhost:3000/api/products?${q}`, params);

  check(res, {
    "status is 200": (r) => r.status === 200,
  });

  sleep(0.5);
}