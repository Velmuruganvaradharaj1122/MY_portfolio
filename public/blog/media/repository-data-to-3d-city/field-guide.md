# Turning Repository Data Into an Interactive 3D City

Lab Notes · Know You

## Workflow

1. Normalize data
2. Map to geometry
3. Render and pick
4. Profile frames

## Exercise

Render the sample mapping in two scene implementations, then compare draw calls and frame times under the same camera and device settings.

```text
Example height mapping
0 stars → height 1
7 stars → height 4
63 stars → height 7
```

## Review checklist

- Record your input, environment, and what you expected to observe.
- Label illustrative, historical, and newly measured results separately.
- Save enough evidence for somebody else to repeat your result.

## References

- [Three.js · InstancedMesh](https://threejs.org/docs/pages/InstancedMesh.html) — Explains how shared geometry and material can reduce draw calls through instancing.
- [GitHub REST API · Pagination](https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api) — Describes following pagination links when reading repository data.
- [Three.js · WebGLRenderer info](https://threejs.org/docs/pages/WebGLRenderer.html#info) — Documents renderer statistics such as draw calls.

Original companion materials are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
