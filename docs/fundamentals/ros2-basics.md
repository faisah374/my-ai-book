---
sidebar_position: 2
title: Chapter 2 - ROS 2 Basics
---

# Chapter 2: ROS 2 Basics

## Learning Objectives

1. Understand the architecture and design principles of ROS 2
2. Create and manage ROS 2 nodes, topics, services, and actions
3. Write publisher and subscriber nodes in Python
4. Visualize ROS 2 communication using command-line tools
5. Configure Quality of Service (QoS) for reliable communication

## Prerequisites

- **Chapter 1**: Introduction to Robotics
- **Required**: Python 3.10+, Ubuntu 22.04 LTS (or Docker)
- **Installation**: ROS 2 Humble or Jazzy

## Chapter Summary

ROS 2 (Robot Operating System 2) is the middleware framework that provides communication infrastructure, build tools, and libraries for developing robot software. This chapter covers nodes, topics, services, and actions - the building blocks of ROS 2 applications.

---

## 1. What is ROS 2?

ROS 2 is an **open-source robotic middleware** providing:

- **Inter-process communication** via DDS (Data Distribution Service)
- **Build system** (colcon) for managing packages
- **Libraries** for common robotics tasks (navigation, perception, manipulation)
- **Tools** for debugging, visualization, and logging

### 1.1 ROS 2 vs ROS 1

| Feature | ROS 1 | ROS 2 |
|---------|-------|-------|
| **Communication** | Custom TCPROS | DDS (standard) |
| **Real-time** | Limited | Native support |
| **Security** | None | Built-in (SROS2) |
| **Multi-robot** | Difficult | Native support |
| **Platforms** | Linux only | Linux, Windows, macOS |

---

## 2. ROS 2 Architecture

```mermaid
graph TB
    A[Application Layer] -->|Uses| B[Client Libraries]
    B -->|rclpy, rclcpp| C[ROS 2 Core]
    C -->|rcl| D[rmw - ROS Middleware Interface]
    D -->|DDS| E[DDS Implementation]
    E -->|Network| F[Communication Layer]

    style A fill:#e1f5e1
    style C fill:#e1e5f5
    style E fill:#f5e1e1
```

### 2.1 Core Concepts

- **Node**: A process that performs computation (e.g., sensor driver, planner)
- **Topic**: Named bus for asynchronous message passing
- **Service**: Synchronous request-response communication
- **Action**: Asynchronous goal-based tasks with feedback
- **Parameter**: Configuration values for nodes

---

## 3. Hands-on Lab: First ROS 2 Node

### Lab 3.1: Hello World Publisher

```python
#!/usr/bin/env python3
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class HelloPublisher(Node):
    def __init__(self):
        super().__init__('hello_publisher')
        self.publisher_ = self.create_publisher(String, 'hello_topic', 10)
        self.timer = self.create_timer(1.0, self.timer_callback)
        self.count = 0

    def timer_callback(self):
        msg = String()
        msg.data = f'Hello ROS 2! Count: {self.count}'
        self.publisher_.publish(msg)
        self.get_logger().info(f'Publishing: "{msg.data}"')
        self.count += 1

def main(args=None):
    rclpy.init(args=args)
    node = HelloPublisher()
    rclpy.spin(node)
    node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Lab 3.2: Subscriber Node

```python
#!/usr/bin/env python3
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class HelloSubscriber(Node):
    def __init__(self):
        super().__init__('hello_subscriber')
        self.subscription = self.create_subscription(
            String,
            'hello_topic',
            self.listener_callback,
            10)

    def listener_callback(self, msg):
        self.get_logger().info(f'Received: "{msg.data}"')

def main(args=None):
    rclpy.init(args=args)
    node = HelloSubscriber()
    rclpy.spin(node)
    node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

**Run the nodes**:
```bash
# Terminal 1
python3 hello_publisher.py

# Terminal 2
python3 hello_subscriber.py
```

---

## 4. Topics and Messages

### 4.1 Standard Message Types

- `std_msgs`: Basic types (String, Int32, Float64, Bool)
- `geometry_msgs`: Poses, twists, transforms
- `sensor_msgs`: Images, point clouds, IMU, LaserScan
- `nav_msgs`: Odometry, paths, maps

### 4.2 Quality of Service (QoS)

Configure reliability, durability, and latency:

```python
from rclpy.qos import QoSProfile, ReliabilityPolicy, HistoryPolicy

qos = QoSProfile(
    reliability=ReliabilityPolicy.RELIABLE,
    history=HistoryPolicy.KEEP_LAST,
    depth=10
)

self.publisher_ = self.create_publisher(String, 'topic', qos)
```

---

## Chapter Summary

✅ **ROS 2 architecture**: Nodes, topics, services, actions communicate via DDS
✅ **Python client library (rclpy)**: Create publishers, subscribers, and timers
✅ **Message types**: Standard messages for common robotics data
✅ **QoS policies**: Configure communication reliability and performance

**Next**: [Chapter 3: Simulation Setup](./03-simulation-setup) - Learn Gazebo and Isaac Sim

---

## References

[1] Open Robotics, "ROS 2 Documentation," https://docs.ros.org/en/humble/

[2] S. Macenski et al., "Robot Operating System 2," *Science Robotics*, vol. 7, no. 66, 2022.
