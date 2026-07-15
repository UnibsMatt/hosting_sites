import type { BusinessConfig } from "../schema.js";

/**
 * Values shared by the Dockerfile, docker-compose, Kubernetes manifests,
 * and GitHub Actions workflow. Domain and registry are intentionally left
 * as `${VAR}` placeholders resolved by the CI/CD pipeline at deploy time
 * (via `envsubst`) — never hardcoded, per the "no hardcoded domains" rule.
 */
export function deriveDeploymentValues(config: BusinessConfig) {
  return {
    slug: config.slug,
    businessName: config.businessName,
    imageName: config.slug,
    containerPort: 3000,
    // Resolved by CI from repo/environment variables — see .github/workflows/ci-cd.yml
    imageRef: "${REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG}",
    hostPlaceholder: `${config.slug}.\${BASE_DOMAIN}`,
  };
}
