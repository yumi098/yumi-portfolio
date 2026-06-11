import type { Project } from '../lib/types'

// ============================================================
// 在这里添加你的项目
// 图片放到 public/images/projects/ 目录下
// 视频建议上传 B 站/YouTube 后填入对应 ID
// ============================================================

export const projects: Project[] = [
  {
    id: 'visual-inertial-slam',
    title: '基于 ORB-SLAM3 的视觉惯性里程计系统',
    shortDescription: '在 Jetson Xavier 嵌入式平台实现 VI-SLAM，支持单/双目 + IMU 融合模式',
    fullDescription: `
      本项目基于 ORB-SLAM3 进行二次开发，针对室内移动机器人场景做了深度优化：
      1. 替换特征提取模块，结合 SuperPoint 提升弱纹理场景下的特征点数量
      2. 集成 IMU 预积分，提高快速运动下的定位鲁棒性
      3. 实现地图复用与多会话地图合并，支持大场景长时间运行
      4. 编写 ROS 节点，封装为标准服务供其他模块调用
    `,
    cover: '/images/projects/slam-cover.jpg',
    videoUrl: 'https://www.bilibili.com/video/BV1xxxxxxx',
    bilibiliId: 'BV1xxxxxxx',
    githubUrl: 'https://github.com/yourname/vi-slam',
    paperUrl: '',
    techStack: ['C++', 'OpenCV', 'Eigen', 'GTSAM', 'ROS', 'CUDA'],
    highlights: [
      '定位精度：ATE RMSE 0.15m（EuRoC 数据集）',
      '运行帧率：30 FPS（Jetson Xavier）',
      '回环检测 F1-score：0.92',
      '已在仓储 AGV 实际场景运行 6 个月',
    ],
    role: '算法负责人',
    duration: '2024.03 - 2024.09',
    category: 'slam',
    featured: true,
    date: '2024-09',
  },
  {
    id: 'pointcloud-detection',
    title: '基于 CenterPoint 的 3D 目标检测',
    shortDescription: '在 nuScenes 数据集上实现自动驾驶场景的 3D 目标检测与跟踪',
    fullDescription: `
      基于 CenterPoint 框架实现 3D 目标检测，支持 10 类常见交通参与者：
      - 数据增强：GT-Paste + 雨雾噪点模拟
      - 损失函数优化：改进 focal loss 解决类别不平衡
      - 部署优化：TensorRT 加速 + FP16 量化
    `,
    cover: '/images/projects/detection-cover.jpg',
    githubUrl: 'https://github.com/yourname/centerpoint',
    techStack: ['Python', 'PyTorch', 'TensorRT', 'CUDA', 'PointPillars'],
    highlights: [
      'mAP: 0.612 (nuScenes val set)',
      '推理速度：42 FPS (RTX 3090)',
      'NDS: 0.687',
    ],
    role: '核心开发者',
    duration: '2023.11 - 2024.02',
    category: 'detection',
    featured: true,
    date: '2024-02',
  },
  {
    id: 'lidar-camera-calib',
    title: '激光雷达-相机在线标定系统',
    shortDescription: '无需标定板，基于自然场景特征自动求解外参',
    fullDescription: `
      针对传统标定板方法效率低、对场景要求高的问题，提出了基于 PnP-RANSAC
      和互信息约束的在线标定方法。可在车辆正常行驶过程中持续优化外参。
    `,
    cover: '/images/projects/calib-cover.jpg',
    techStack: ['C++', 'PCL', 'OpenCV', 'Ceres', 'ROS'],
    highlights: [
      '外参估计精度：旋转误差 < 0.1°，平移误差 < 0.02m',
      '单帧标定耗时 < 50ms',
      '支持动态环境持续优化',
    ],
    role: '独立完成',
    duration: '2023.06 - 2023.09',
    category: 'calibration',
    date: '2023-09',
  },
  {
    id: 'dynamic-slam',
    title: '动态场景下的鲁棒 SLAM',
    shortDescription: '结合语义分割剔除动态物体，提升动态场景定位稳定性',
    fullDescription: `
      通过轻量级语义分割网络（YOLOv8-Seg）实时识别潜在动态物体，
      在 ORB-SLAM2 框架中引入动态特征点剔除模块，并设计基于运动一致性
      的回环验证策略。
    `,
    cover: '/images/projects/dynamic-slam-cover.jpg',
    techStack: ['C++', 'PyTorch', 'TensorRT', 'ROS'],
    highlights: [
      '动态场景下 ATE 降低 47%',
      '语义推理：25 FPS (Jetson Orin)',
      '发表 ICRA 2024 Workshop',
    ],
    category: 'slam',
    date: '2024-04',
  },
  {
    id: 'stereo-depth',
    title: '基于深度学习的立体匹配',
    shortDescription: 'RAFT-Stereo 工程化部署，用于室内场景稠密建图',
    fullDescription: 'RAFT-Stereo 模型的工程化改造：模型量化、CUDA 加速、ROS 集成',
    cover: '/images/projects/stereo-cover.jpg',
    techStack: ['Python', 'PyTorch', 'TensorRT', 'CUDA'],
    category: 'other',
    date: '2023-03',
  },
]

export const getProjectById = (id: string): Project | undefined =>
  projects.find(p => p.id === id)

export const getFeaturedProjects = (): Project[] =>
  projects.filter(p => p.featured)

export const getProjectsByCategory = (category: string): Project[] =>
  projects.filter(p => p.category === category)
