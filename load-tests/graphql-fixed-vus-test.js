import http from "k6/http";
import { check, sleep } from "k6";
import { Rate } from "k6/metrics";

const BASE_URL = __ENV.BASE_URL || "http://localhost:4000/";
const VUS = Number(__ENV.VUS || 10);
const DURATION = __ENV.DURATION || "60s";

if (!Number.isInteger(VUS) || VUS < 1) {
  throw new Error("VUS must be a positive integer.");
}

const graphqlSuccess = new Rate("graphql_success");

// This deliberately requests the full release-list shape so both the
// unoptimized and optimized versions can be tested with the same payload.
const payload = JSON.stringify({
  query: `
    query BenchmarkReleases {
      releases {
        id
        name
        date
        additionalInfo
        status
        completedStepsCount
        totalSteps
        steps {
          id
          label
          completed
        }
      }
    }
  `,
});

export const options = {
  scenarios: {
    fixed_concurrency: {
      executor: "constant-vus",
      vus: VUS,
      duration: DURATION,
      gracefulStop: "10s",
    },
  },
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<500"],
    graphql_success: ["rate>0.99"],
  },
};

export default function () {
  const response = http.post(BASE_URL, payload, {
    headers: { "Content-Type": "application/json" },
    timeout: "10s",
  });

  let body = null;
  try {
    body = response.json();
  } catch {
    // Non-JSON responses are treated as failed GraphQL responses.
  }

  const successfulResponse =
    response.status === 200 &&
    body !== null &&
    body.errors === undefined &&
    Array.isArray(body?.data?.releases);

  graphqlSuccess.add(successfulResponse);

  check(response, {
    "HTTP status is 200": (res) => res.status === 200,
    "GraphQL returns releases without errors": () => successfulResponse,
  });

  sleep(1);
}
