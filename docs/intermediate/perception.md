---
sidebar_position: 4
title: Chapter 4 - Perception Systems
---

# Chapter 4: Perception Systems for Humanoid Robots

## Learning Objectives
1. Understand camera and depth sensor integration in ROS 2
2. Process point clouds for 3D perception
3. Implement object detection using computer vision
4. Apply sensor fusion techniques

## Prerequisites
- Chapters 1-3
- Python, OpenCV, PCL basics

## Chapter Summary
Perception enables robots to understand their environment through cameras, LiDAR, and depth sensors. This chapter covers vision pipelines, 3D processing, and object recognition.

---

##1. Vision Systems

### Sensor Types:
- RGB cameras
- Depth cameras (RealSense, Kinect)
- LiDAR (2D/3D scanning)

### ROS 2 Integration:
```python
from sensor_msgs.msg import Image
from cv_bridge import CvBridge

class VisionNode(Node):
    def __init__(self):
        super().__init__('vision_node')
        self.subscription = self.create_subscription(
            Image, '/camera/image_raw', self.image_callback, 10)
        self.bridge = CvBridge()

    def image_callback(self, msg):
        cv_image = self.bridge.imgmsg_to_cv2(msg, 'bgr8')
        # Process image here
```

---

## 2. Point Cloud Processing

```python
import open3d as o3d

# Load and visualize point cloud
pcd = o3d.io.read_point_cloud("scan.pcd")
o3d.visualization.draw_geometries([pcd])
```

---

## References
[1] R. B. Rusu and S. Cousins, "3D is here: Point Cloud Library," ICRA 2011.
[2] K. He et al., "Mask R-CNN," ICCV 2017.
