---
sidebar_position: 8
title: Chapter 8 - Sim-to-Real Transfer
---

# Chapter 8: Sim-to-Real Transfer

## Learning Objectives
1. Understand the sim-to-real gap
2. Apply domain randomization techniques
3. Implement system identification
4. Deploy simulation-trained policies on real robots

## Prerequisites
- Chapters 1-7
- Real robot hardware (optional)

## Chapter Summary
Sim-to-real transfer enables policies trained in simulation to work on real robots through domain randomization and careful calibration.

---

## 1. The Sim-to-Real Gap

**Causes**:
- Physics approximations
- Sensor noise differences
- Actuator dynamics
- Environmental variability

**Solutions**:
- Domain randomization
- Sim-to-real transfer learning
- System identification

---

## 2. Domain Randomization

```python
# Randomize physics parameters
friction_range = (0.5, 1.5)
mass_range = (0.8, 1.2)

for episode in range(num_episodes):
    friction = np.random.uniform(*friction_range)
    mass = np.random.uniform(*mass_range) * nominal_mass

    # Train with randomized parameters
```

---

## References
[1] J. Tobin et al., "Domain randomization," IROS 2017.
[2] X. B. Peng et al., "Sim-to-Real Transfer," ICRA 2018.
