---
sidebar_position: 3
title: Chapter 3 - Simulation Setup
---

# Chapter 3: Simulation Setup (Gazebo & Isaac Sim)

## Learning Objectives

1. Set up Gazebo Fortress for ROS 2 simulation
2. Install and configure NVIDIA Isaac Sim
3. Create and launch robot models in simulation
4. Understand URDF and SDF formats for robot description
5. Compare Gazebo and Isaac Sim capabilities

## Prerequisites

- **Chapters 1-2**: Robotics basics and ROS 2
- **Hardware**: NVIDIA GPU (RTX 3060+) for Isaac Sim
- **Software**: Ubuntu 22.04, ROS 2 Humble

## Chapter Summary

Simulation environments are essential for developing and testing robots safely before real-world deployment. This chapter covers Gazebo (open-source) and NVIDIA Isaac Sim (photorealistic, physics-accurate) setup and usage.

---

## 1. Why Simulation?

**Benefits**:
- Safe testing of control algorithms
- Rapid iteration without hardware
- Scalable parallel training (RL)
- Cost-effective development

**Tradeoffs**:
- Sim-to-real gap
- Computational requirements
- Physics approximations

---

## 2. Gazebo Setup

```bash
# Install Gazebo Fortress (recommended for ROS 2 Humble)
sudo apt update
sudo apt install ros-humble-gazebo-ros-pkgs

# Verify installation
gz sim --version
```

### 2.1 Launch Simple World

```bash
gz sim empty.sdf
```

---

## 3. Isaac Sim Setup

Visit: https://developer.nvidia.com/isaac-sim

**Requirements**:
- NVIDIA GPU (RTX 3060+, 8GB+ VRAM)
- Ubuntu 22.04
- Omniverse Launcher

**Key Features**:
- Photorealistic rendering (RTX ray tracing)
- PhysX 5 physics simulation
- ROS 2 bridge for seamless integration
- Synthetic data generation for AI training

---

## 4. Hands-on Lab: Robot Model in Gazebo

### Lab 4.1: Create URDF

```xml
<?xml version="1.0"?>
<robot name="simple_robot">
  <link name="base_link">
    <visual>
      <geometry>
        <box size="0.5 0.3 0.2"/>
      </geometry>
    </visual>
  </link>
</robot>
```

Save as `simple_robot.urdf`, then:

```bash
ros2 run gazebo_ros spawn_entity.py -entity my_robot -file simple_robot.urdf
```

---

## Chapter Summary

✅ Set up Gazebo and Isaac Sim environments
✅ Understand simulation benefits and limitations
✅ Create robot models using URDF
✅ Integrate simulations with ROS 2

**Next**: [Chapter 4: Perception](../intermediate/04-perception)

---

## References

[1] Open Robotics, "Gazebo Documentation," http://gazebosim.org/
[2] NVIDIA, "Isaac Sim Documentation," https://docs.omniverse.nvidia.com/isaacsim/
