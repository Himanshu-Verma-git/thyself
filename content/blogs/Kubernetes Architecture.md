Tags: [[Kubernetes]]
# Summary:
k8s is a container orchestration tool. Lets you deploy container as code. Source of truth: Deployment file.

# Architecture:

Kubernetes manages the deployment as a cluster. 1 deployment = 1 cluster(mostly) = 1 project(multiple container for separate services, copies of containers).

## Cluster

![[Pasted image 20260126130116.png]]
### 1. [Control Plane](https://kubernetes.io/docs/reference/glossary/?all=true#term-control-plane)
Make global decisions about the cluster, most critical part, without it there is no accessibility to any container or pods.
Roles:
1. Provisioning
2. Scheduling
3. Events and triggers

**Note:** Destruction of control plane doesn't cause the pods to die, only the access is lost now.

#### 	1. Kube API server: 
- The API server is a component of the Kubernetes [control plane](https://kubernetes.io/docs/reference/glossary/?all=true#term-control-plane) that exposes the Kubernetes API. The API server is the front end for the Kubernetes control plane, any and all interactions with the cluster happen from here
- kube-apiserver is designed to **scale horizontally**—that is, it scales by deploying more instances. You can run several instances of kube-apiserver and balance traffic between those instances.
#### 	2. Kube-Controller-Manager
Control plane component that runs [controller](https://kubernetes.io/docs/concepts/architecture/controller/) processes.

Logically, each [controller](https://kubernetes.io/docs/concepts/architecture/controller/) is a separate process, but to reduce complexity, they are all compiled into a single binary and run in a single process.

There are many different types of controllers. Some examples of them are:

- Node controller: Responsible for noticing and responding when nodes go down.
- Job controller: Watches for Job objects that represent one-off tasks, then creates Pods to run those tasks to completion.
- EndpointSlice controller: Populates EndpointSlice objects (to provide a link between Services and Pods).
- ServiceAccount controller: Create default ServiceAccounts for new namespaces.

The above is not an exhaustive list.
#### 	3. Kube-Scheduler
- Control plane component that watches for newly created [Pods](https://kubernetes.io/docs/concepts/workloads/pods/) with no assigned [node](https://kubernetes.io/docs/concepts/architecture/nodes/), and selects a node for them to run on.

- Factors taken into account for scheduling decisions include: individual and collective [resource](https://kubernetes.io/docs/reference/glossary/?all=true#term-infrastructure-resource) requirements, hardware/software/policy constraints, affinity and anti-affinity specifications, data locality, inter-workload interference, and deadlines.
#### 	4. [etcd](https://etcd.io/docs/)
- Consistent and highly-available key value store used as Kubernetes' backing store for all cluster data.

- If your Kubernetes cluster uses etcd as its backing store, make sure you have a [back up](https://kubernetes.io/docs/tasks/administer-cluster/configure-upgrade-etcd/#backing-up-an-etcd-cluster) plan for the data.
#### 	5. Cloud-Controller-Manager
Allows to connect to cloud provider's API to create and manage pods on cloud
### 2. Nodes
#### 	1. Pods:
The pods are the basic unit that can be controlled using the control plane. A single pod allows you to run multiple containers. The containers can be heterogeneous and can be replicated desired amount of times.

#### 	2. Kubelet
An agent that runs on each [node](https://kubernetes.io/docs/concepts/architecture/nodes/) in the cluster. It makes sure that [containers](https://kubernetes.io/docs/concepts/containers/) are running in a [Pod](https://kubernetes.io/docs/concepts/workloads/pods/).

The [kubelet](https://kubernetes.io/docs/reference/command-line-tools-reference/kubelet/) takes a set of PodSpecs that are provided through various mechanisms and ensures that the containers described in those PodSpecs are running and healthy. The kubelet doesn't manage containers which were not created by Kubernetes.
#### 	3. Kube-Proxy
kube-proxy is a network proxy that runs on each [node](https://kubernetes.io/docs/concepts/architecture/nodes/) in your cluster, implementing part of the Kubernetes [Service](https://kubernetes.io/docs/concepts/services-networking/service/) concept.

[kube-proxy](https://kubernetes.io/docs/reference/command-line-tools-reference/kube-proxy/) **maintains network rules on nodes.** These network rules allow network communication to your Pods from network sessions inside or outside of your cluster.

#### 	4. [Container runtime](https://kubernetes.io/docs/concepts/architecture/#container-runtime)

A fundamental component that empowers Kubernetes to run containers effectively. It is responsible for managing the execution and lifecycle of containers within the Kubernetes environment.

Kubernetes supports container runtimes such as [containerd](https://containerd.io/docs/), [CRI-O](https://cri-o.io/#what-is-cri-o), and any other implementation of the [Kubernetes CRI (Container Runtime Interface)](https://github.com/kubernetes/community/blob/master/contributors/devel/sig-node/container-runtime-interface.md).
