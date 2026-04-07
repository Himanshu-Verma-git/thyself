## Objects in Kubernetes

All Kubernetes Objects/ Workload Resources: https://kubernetes.io/docs/reference/kubernetes-api/workload-resources/

_Kubernetes objects_ are persistent entities in the Kubernetes system. Kubernetes uses these entities to represent the state of your cluster. Specifically, they can describe:

- What containerized applications are running (and on which nodes)
- The resources available to those applications
- The policies around how those applications behave, such as restart policies, upgrades, and fault-tolerance

To work with Kubernetes objects—whether to create, modify, or delete them—you'll need to use the [Kubernetes API](https://kubernetes.io/docs/concepts/overview/kubernetes-api/).

### Object Spec and Object Status
Almost all objects have spec and status, the former is provided by the user, the latter is updated by Kubernetes API.

**Spec**(Desired State): For objects that have a `spec`, you set this when you create the object, providing a description of the characteristics you want the resource to have: its _desired state_.

**Status**(Current State): The `status` describes the _current state_ of the object, supplied and updated by the Kubernetes system and its components. The Kubernetes [control plane](https://kubernetes.io/docs/reference/glossary/?all=true#term-control-plane) continually and actively manages every object's actual state to match the desired state you supplied.

