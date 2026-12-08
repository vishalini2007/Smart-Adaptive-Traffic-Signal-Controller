
# 🚦 Smart Adaptive Traffic Signal Controller

### Throughput-Optimized Adaptive Traffic Management System

## 📌 Project Overview

Smart Adaptive Traffic Signal Controller is a simulation-based intelligent traffic management system that dynamically adjusts traffic signal timings based on vehicle density.

The system aims to reduce waiting time, minimize traffic congestion, improve vehicle throughput, and ensure pedestrian and emergency vehicle safety.

## ❗ Problem Statement

Traditional fixed-time traffic signals allocate equal or predefined green-light durations regardless of actual traffic density.

This leads to:
- Unnecessary vehicle waiting time.
- Increased traffic congestion.
- Inefficient signal allocation.
- Delayed emergency vehicle movement.
- Lack of structured pedestrian crossing management.

## 💡 Proposed Solution

Our system uses a weighted vehicle-density model to dynamically allocate green signal time.

A safety constraint layer validates every signal decision to ensure safe and fair traffic management.

## ✨ Key Features

- Dynamic Traffic Signal Control
- Weighted Vehicle Density Calculation
- Adaptive Green Signal Timing
- Pedestrian Crossing Protection
- Emergency Vehicle Priority
- Traffic Starvation Prevention
- Fixed-Time vs Adaptive Performance Comparison
- Four-Way Intersection Simulation
- Live Traffic Monitoring Dashboard

## ⚙️ How It Works

1. Collect simulated vehicle density from four directions.
2. Calculate weighted traffic density.
3. Identify the highest-priority traffic approach.
4. Calculate the required green signal duration.
5. Validate timing through the safety constraint layer.
6. Update the traffic signals dynamically.

## 🚗 Vehicle Weighting Model

| Vehicle Type | Weight |
|---|---:|
| Cycle | 0.1 |
| Bike | 0.2 |
| Auto | 0.3 |
| Car | 0.4 |
| Van | 0.6 |
| Bus / Truck | 1.0 |

## 🛡️ Safety Features

- Mandatory pedestrian phase.
- Minimum and maximum green-time limits.
- Emergency vehicle preemption.
- Prevention of conflicting signal phases.
- Fair service for waiting approaches.

## 📊 Expected Benefits

- Reduced average waiting time.
- Improved traffic throughput.
- Reduced vehicle queue length.
- Guaranteed pedestrian phase.
- Fair emergency vehicle passage.
- Reduced unnecessary vehicle idling.

## 🧪 Project Implementation

This project uses a software-based traffic simulation.

**Note:** Hardware and live camera feeds are not required in the current simulation.

## 🔮 Future Enhancements

- Real-time camera-based vehicle detection.
- IoT sensor integration.
- ESP32 hardware connectivity.
- Machine Learning-based traffic prediction.
- Real-world smart city deployment.

## 👥 Team

**Team Name:** ThinkForge

**Project:** Smart Adaptive Traffic Signal Controller
