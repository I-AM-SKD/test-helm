# test-helm

A small Express app that says hello, plus the Helm chart I use to run it on Kubernetes. I built it to learn Docker, Helm and Helmfile.

The page calls `/api/hello` and shows the reply, the app version and how long the request took.

## Run it locally

```bash
npm ci
npm start
```

Open http://localhost:3000. Set `PORT` to use a different port.

## Run it in Docker

```bash
docker build -t node-helm-hello-world:1.1.0 .
docker run --rm -p 3000:3000 node-helm-hello-world:1.1.0
```

## Deploy it with Helm

You need a cluster that `kubectl` can reach. The chart pulls `iamskdey/node-helm-hello-world:1.1.0` from Docker Hub.

```bash
helm install my-node-helm-chart ./node-helm-hello-world
kubectl port-forward svc/my-node-helm-chart-node-helm-hello-world 3000:3000
```

Then open http://localhost:3000.

To check that the service responds inside the cluster:

```bash
helm test my-node-helm-chart
```

To remove it:

```bash
helm uninstall my-node-helm-chart
```

### With Helmfile

`helmfile.yaml` describes the same release, so use this instead of `helm install`:

```bash
helmfile sync
```

It also has a commented-out example of loading the chart from Git.

## Settings

These are the ones you're most likely to change in `node-helm-hello-world/values.yaml`:

| Value | Default |
| --- | --- |
| `replicaCount` | `1` |
| `image.repository` | `iamskdey/node-helm-hello-world` |
| `image.tag` | `1.1.0` |
| `service.type` | `NodePort` |
| `ingress.enabled` | `false` |
| `autoscaling.enabled` | `false` |

Leave `service.port` at 3000. The chart uses it as the container port too, but doesn't pass it to the app, so changing it makes the health checks fail.

## Releasing a new version

1. Change `version` in `package.json`. The page shows this number.
2. Build the image with the new tag and push it.
3. Update `image.tag` in `values.yaml`, and `appVersion` and `version` in `Chart.yaml`.
4. Run `helm upgrade my-node-helm-chart ./node-helm-hello-world`.
